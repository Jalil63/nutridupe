import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const { email, source = 'website' } = await request.json();

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();

    const { error } = await supabase
      .from('email_subscribers')
      .insert([{ email: cleanEmail, source }]);

    if (error) {
      // 23505 is PostgreSQL unique_violation (already subscribed)
      if (error.code === '23505') {
        return NextResponse.json(
          { message: "You're already on the list!" },
          { status: 200 }
        );
      }
      console.error('Supabase subscribe error:', error);
      return NextResponse.json(
        { error: 'Could not save your email. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "You're subscribed! Watch for new label audits." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid request.' },
      { status: 400 }
    );
  }
}
