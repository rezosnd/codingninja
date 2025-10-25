import { NextResponse } from 'next/server';
import { connectToDatabase } from '../../../lib/mongoose';
import Club from '../../../models/Club';

export async function GET() {
  try {
    await connectToDatabase();
    const items = await Club.find().sort({ createdAt: -1 }).limit(200);
    return NextResponse.json(items);
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const data = await request.json();
    const c = await Club.create(data);
    return NextResponse.json(c, { status: 201 });
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
