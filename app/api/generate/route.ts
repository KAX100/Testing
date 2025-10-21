import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { supabase } from '@/lib/db/supabase';
import { generatePresentationWithClaude } from '@/lib/ai/claude';
import { generatePresentationWithGPT4 } from '@/lib/ai/openai';
import { generateShareId } from '@/lib/utils';
import { GenerationRequest, ApiResponse, Card } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body: GenerationRequest = await req.json();
    const { topic, template, aiProvider = 'claude', additionalContext } = body;

    if (!topic || !template) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check user credits
    const { data: creditsData, error: creditsError } = await supabase
      .from('user_credits')
      .select('credits')
      .eq('user_id', userId)
      .single();

    if (creditsError || !creditsData || creditsData.credits <= 0) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Insufficient credits', data: { credits: 0 } },
        { status: 403 }
      );
    }

    // Generate presentation using AI
    let cards: Card[];
    try {
      if (aiProvider === 'gpt4') {
        cards = await generatePresentationWithGPT4(topic, template, additionalContext);
      } else {
        cards = await generatePresentationWithClaude(topic, template, additionalContext);
      }
    } catch (aiError) {
      console.error('AI generation error:', aiError);
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Failed to generate presentation' },
        { status: 500 }
      );
    }

    // Create presentation in database
    const shareId = generateShareId();
    const { data: presentation, error: presentationError } = await supabase
      .from('presentations')
      .insert({
        user_id: userId,
        title: topic,
        cards,
        template,
        is_public: false,
        share_id: shareId,
      })
      .select()
      .single();

    if (presentationError) {
      console.error('Database error:', presentationError);
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Failed to save presentation' },
        { status: 500 }
      );
    }

    // Deduct credit
    const { error: updateError } = await supabase
      .from('user_credits')
      .update({
        credits: creditsData.credits - 1,
        total_generated: (creditsData.total_generated || 0) + 1,
      })
      .eq('user_id', userId);

    if (updateError) {
      console.error('Credit update error:', updateError);
    }

    return NextResponse.json<ApiResponse>({
      success: true,
      data: {
        presentationId: presentation.id,
        cards,
        creditsUsed: 1,
        remainingCredits: creditsData.credits - 1,
      },
    });
  } catch (error) {
    console.error('Generate API error:', error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
