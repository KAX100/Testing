import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/db/supabase';
import { ApiResponse } from '@/types';

// GET shared presentation (public route)
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ shareId: string }> }
) {
  try {
    const { shareId } = await params;

    const { data: presentation, error } = await supabase
      .from('presentations')
      .select('*')
      .eq('share_id', shareId)
      .eq('is_public', true)
      .single();

    if (error || !presentation) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Presentation not found or not public' },
        { status: 404 }
      );
    }

    return NextResponse.json<ApiResponse>({
      success: true,
      data: presentation,
    });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
