import nodemailer from 'nodemailer';

type MailOptions = {
  to: string;
  subject: string;
  text?: string;
  html?: string;
};

let transporter: nodemailer.Transporter | null = null;

function createTransporter() {
  if (transporter) return transporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) return null;

  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465, // true for 465, false for other ports
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

export async function sendMail(opts: MailOptions) {
  const t = createTransporter();
  const from = process.env.SMTP_USER || `no-reply@localhost`;
  if (!t) {
    // Fallback: log to console when SMTP is not configured
    // This keeps the app usable without real SMTP credentials during development
    // eslint-disable-next-line no-console
    console.log('[mailer] SMTP not configured; printing mail to console instead:', { from, ...opts });
    return Promise.resolve({ ok: true, info: 'logged-to-console' });
  }

  const info = await t.sendMail({ from, to: opts.to, subject: opts.subject, text: opts.text, html: opts.html });
  return { ok: true, info };
}

export default { sendMail };
