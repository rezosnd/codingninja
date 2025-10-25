import { NextResponse } from 'next/server';
import { connectToDatabase } from '../../../lib/mongoose';
import Notice from '../../../models/Notice';

export async function GET() {
  try {
    await connectToDatabase();
    const notices = await Notice.find().sort({ createdAt: -1 }).limit(200);
    return NextResponse.json(notices);
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const data = await request.json();
    const notice = await Notice.create(data);
    return NextResponse.json(notice, { status: 201 });
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
