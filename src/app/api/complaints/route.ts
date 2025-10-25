import { NextResponse } from 'next/server';
import { connectToDatabase } from '../../../lib/mongoose';
import Complaint from '../../../models/Complaint';
import { sendMail } from '../../../lib/mailer';

export async function GET() {
  try {
    await connectToDatabase();
    const items = await Complaint.find().sort({ createdAt: -1 }).limit(200);
    return NextResponse.json(items);
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const data = await request.json();
    const complaint = await Complaint.create(data);

    // Notify admin if configured
    try {
      const admin = process.env.ADMIN_EMAIL || process.env.SMTP_USER;
      if (admin) {
        await sendMail({
          to: admin,
          subject: `New complaint: ${complaint.title}`,
          text: `A new complaint was created.\n\nTitle: ${complaint.title}\nDescription: ${complaint.description}`,
        });
      }
    } catch (mailErr) {
      // swallow mail errors but log
      // eslint-disable-next-line no-console
      console.error('[complaints] failed to send mail', mailErr);
    }

    return NextResponse.json(complaint, { status: 201 });
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
