import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

/**
 * Contact form endpoint.
 *
 * The site previously simulated submission client-side, so every enquiry was
 * lost. This actually delivers, using the SMTP credentials configured in the
 * environment (the serviwo.com mailbox on GoDaddy).
 *
 * Required env vars: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, CONTACT_TO.
 * Optional: SMTP_SECURE ('true' for port 465), MAIL_FROM (display name/address).
 */

/** Submitted values are interpolated into HTML — escape them. */
function escapeHtml(value: string) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Strip CRLF so user input can never inject mail headers. */
function singleLine(value: string, max = 160) {
  return String(value).replace(/[\r\n]+/g, ' ').slice(0, max);
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const projectType =
    typeof body.projectType === 'string' ? body.projectType.trim() : '';

  if (!fullName || !email || !message) {
    return NextResponse.json(
      { error: 'Name, email and message are required.' },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "That email address doesn't look right." },
      { status: 400 }
    );
  }

  if (message.length > 5000) {
    return NextResponse.json({ error: 'Message is too long.' }, { status: 400 });
  }

  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASSWORD,
    CONTACT_TO,
    MAIL_FROM,
  } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASSWORD || !CONTACT_TO) {
    // Fail loudly in the log, quietly to the visitor.
    console.error('Contact form: missing SMTP environment variables.');
    return NextResponse.json(
      { error: 'Unable to send right now. Please email us directly.' },
      { status: 500 }
    );
  }

  const port = Number(SMTP_PORT);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    // Explicit flag wins; otherwise 465 implies SSL, everything else STARTTLS.
    secure: SMTP_SECURE ? SMTP_SECURE === 'true' : port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
  });

  const subject = projectType
    ? `[Serviwo] ${singleLine(projectType, 60)} — ${singleLine(fullName, 60)}`
    : `[Serviwo] New enquiry from ${singleLine(fullName, 60)}`;

  try {
    await transporter.sendMail({
      // The From address must be the authenticated mailbox or GoDaddy rejects
      // it; we show the enquirer's name and keep their address as reply-to.
      from: {
        name: singleLine(fullName, 60).replace(/"/g, '') || 'Serviwo website',
        address: SMTP_USER,
      },
      sender: MAIL_FROM || SMTP_USER,
      to: CONTACT_TO,
      replyTo: email,
      subject,
      text: `${fullName} <${email}>\n${projectType ? `Interested in: ${projectType}\n` : ''}\n${message}`,
      html: `
        <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto;border:1px solid #e4ecf3;border-radius:14px;overflow:hidden;">
          <div style="background:linear-gradient(135deg,#0ea5e9,#0369a1);padding:24px 30px;">
            <p style="margin:0;color:rgba(255,255,255,.75);font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;">New enquiry</p>
            <h2 style="margin:8px 0 0;color:#fff;font-size:22px;font-weight:700;letter-spacing:-.02em;">${escapeHtml(fullName)}</h2>
            <p style="margin:6px 0 0;font-size:14px;">
              <a href="mailto:${escapeHtml(email)}" style="color:#e0f2fe;text-decoration:none;">${escapeHtml(email)}</a>
            </p>
          </div>

          ${
            projectType
              ? `<div style="padding:16px 30px;border-bottom:1px solid #e4ecf3;background:#f7fafc;">
                   <p style="margin:0 0 4px;color:#64798f;font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;">Interested in</p>
                   <p style="margin:0;color:#0b1727;font-size:15px;font-weight:600;">${escapeHtml(projectType)}</p>
                 </div>`
              : ''
          }

          <div style="padding:24px 30px;">
            <p style="margin:0 0 10px;color:#64798f;font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;">Message</p>
            <p style="margin:0;color:#33465e;font-size:15px;line-height:1.75;white-space:pre-wrap;">${escapeHtml(message)}</p>
          </div>

          <div style="padding:14px 30px;border-top:1px solid #e4ecf3;background:#f7fafc;">
            <p style="margin:0;color:#93a5b8;font-size:11px;">Sent from serviwo.com</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Contact form: send failed.', err);
    return NextResponse.json(
      { error: 'Could not send your message. Please email us directly.' },
      { status: 500 }
    );
  }
}
