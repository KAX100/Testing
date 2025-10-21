import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { supabase } from '@/lib/db/supabase';
import { ApiResponse } from '@/types';

// GET user credits
export async function GET(req: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get or create user credits
    let { data: credits, error } = await supabase
      .from('user_credits')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error || !credits) {
      // Create initial credits for new user
      const { data: newCredits, error: createError } = await supabase
        .from('user_credits')
        .insert({
          user_id: userId,
          credits: 3,
          total_generated: 0,
        })
        .select()
        .single();

      if (createError) {
        console.error('Database error:', createError);
        return NextResponse.json<ApiResponse>(
          { success: false, error: 'Failed to initialize credits' },
          { status: 500 }
        );
      }

      credits = newCredits;
    }

    return NextResponse.json<ApiResponse>({
      success: true,
      data: credits,
    });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
