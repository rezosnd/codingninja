import { NextResponse } from 'next/server';
import { connectToDatabase } from '../../../lib/mongoose';
import Feedback from '../../../models/Feedback';
import { sendMail } from '../../../lib/mailer';

export async function GET() {
  try {
    await connectToDatabase();
    const items = await Feedback.find().sort({ createdAt: -1 }).limit(200);
    return NextResponse.json(items);
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const data = await request.json();
    const fb = await Feedback.create(data);

    // Notify admin if configured
    try {
      const admin = process.env.ADMIN_EMAIL || process.env.SMTP_USER;
      if (admin) {
        await sendMail({
          to: admin,
          subject: `New feedback${fb.title ? `: ${fb.title}` : ''}`,
          text: `Message:\n${fb.message}`,
        });
      }
    } catch (mailErr) {
      // eslint-disable-next-line no-console
      console.error('[feedback] failed to send mail', mailErr);
    }

    return NextResponse.json(fb, { status: 201 });
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
