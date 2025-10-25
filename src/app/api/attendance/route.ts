import { NextResponse } from 'next/server';
import { connectToDatabase } from '../../../lib/mongoose';
import Attendance from '../../../models/Attendance';

export async function GET() {
  try {
    await connectToDatabase();
    const items = await Attendance.find().sort({ date: -1 }).limit(500);
    return NextResponse.json(items);
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const data = await request.json();
    const att = await Attendance.create(data);
    return NextResponse.json(att, { status: 201 });
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
