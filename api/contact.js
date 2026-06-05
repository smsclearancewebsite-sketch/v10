import nodemailer from 'nodemailer';

const RECIPIENT_EMAIL = 'Sms.clearance@gmail.com';

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

function clean(value) {
  return String(value || '').replace(/[<>]/g, '').trim();
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, message: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const name = clean(body.name);
    const phone = clean(body.phone);
    const email = clean(body.email);
    const message = clean(body.message);
    const source = clean(body.source);
    const website = clean(body.website);

    if (website) {
      return res.status(200).json({ ok: true });
    }

    if (!name || !phone || !message || !isValidEmail(email)) {
      return res.status(400).json({ ok: false, message: 'Please provide name, phone, valid email, and message.' });
    }

    const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpUser || !smtpPass) {
      return res.status(500).json({
        ok: false,
        message: 'Email service is not configured. Add SMTP_USER and SMTP_PASS in Vercel environment variables.',
      });
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const subject = `استفسار جديد من موقع SMS Customs - ${name}`;
    const text = `استفسار جديد من موقع SMS Customs\n\nالاسم: ${name}\nالهاتف: ${phone}\nالبريد الإلكتروني: ${email}\n\nالرسالة:\n${message}\n\nالمصدر: ${source || 'Website'}`;
    const html = `
      <div style="font-family:Arial,sans-serif;line-height:1.7;color:#111;direction:rtl;text-align:right">
        <h2 style="color:#a07c30">استفسار جديد من موقع SMS Customs</h2>
        <table style="border-collapse:collapse;width:100%;max-width:720px">
          <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">الاسم</td><td style="padding:8px;border:1px solid #ddd">${name}</td></tr>
          <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">الهاتف</td><td style="padding:8px;border:1px solid #ddd;direction:ltr;text-align:right">${phone}</td></tr>
          <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">البريد الإلكتروني</td><td style="padding:8px;border:1px solid #ddd;direction:ltr;text-align:right">${email}</td></tr>
          <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">المصدر</td><td style="padding:8px;border:1px solid #ddd;direction:ltr;text-align:right">${source || 'Website'}</td></tr>
        </table>
        <h3 style="margin-top:18px;color:#a07c30">الرسالة</h3>
        <p style="white-space:pre-wrap;background:#f7f7f7;border:1px solid #ddd;padding:14px;border-radius:8px">${message}</p>
      </div>
    `;

    await transporter.sendMail({
      from: `SMS Customs Website <${smtpUser}>`,
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject,
      text,
      html,
    });

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Contact form error:', error);
    return res.status(500).json({ ok: false, message: 'Unable to send the message right now.' });
  }
}
