import { NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabase';

export async function POST(request: Request) {
  try {
    const { farmerId, type, customerPhone } = await request.json();

    if (!farmerId || !type) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Log the lead in Supabase
    const { data, error } = await supabase
      .from('leads')
      .insert([
        { 
          farmer_id: farmerId, 
          type, 
          customer_phone: customerPhone || 'Anonymous' 
        }
      ]);

    if (error) throw error;

    return NextResponse.json({ success: true, message: 'Lead recorded' });
  } catch (err: any) {
    console.error('Lead error:', err.message);
    return NextResponse.json({ error: 'Failed to log lead' }, { status: 500 });
  }
}
