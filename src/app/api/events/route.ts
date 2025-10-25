import { NextResponse } from 'next/server';
import { connectToDatabase } from '../../../lib/mongoose';
import Event from '../../../models/Event';

export async function GET() {
  try {
    await connectToDatabase();
    const events = await Event.find().sort({ createdAt: -1 }).limit(200);
    return NextResponse.json(events);
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const data = await request.json();
    const ev = await Event.create(data);
    return NextResponse.json(ev, { status: 201 });
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
