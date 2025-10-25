import { NextResponse } from 'next/server';
import { connectToDatabase } from '../../../lib/mongoose';

export async function GET() {
  try {
    const conn = await connectToDatabase();
    // mongoose connection readyState: 0 disconnected, 1 connected, 2 connecting, 3 disconnecting
    // return minimal info to avoid exposing sensitive details
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const readyState = (conn as any).connection?.readyState ?? null;
    return NextResponse.json({ ok: true, readyState });
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
