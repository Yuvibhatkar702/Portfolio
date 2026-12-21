import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { connectDB } from '@/lib/mongodb';
import Contact from '@/models/Contact';

export async function GET() {
  try {
    await connectDB();
    const messages = await Contact.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(messages);
  } catch (err) {
    console.error('GET /api/contact error:', err.message);
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(request) {
  try {
    const { name, email, message } = await request.json();
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: 'All fields are required.' },
        { status: 400 }
      );
    }

    await connectDB();
    const saved = await Contact.create({ name, email, message });

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      const notifyMail = {
        from: process.env.EMAIL_USER,
        to: process.env.TO_EMAIL || process.env.EMAIL_USER,
        subject: 'New Portfolio Contact Message',
        html: `
          <h3>New message from your portfolio</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong><br/>${message}</p>
        `,
      };

      const confirmMail = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Thanks for contacting Yuvraj!',
        html: `
          <p>Hi <strong>${name}</strong>,</p>
          <p>Thank you for reaching out! I've received your message and will get back to you soon.</p>
          <br/>
          <p>Regards,<br/>Yuvraj Bhatkar</p>
        `,
      };

      await Promise.allSettled([
        transporter.sendMail(notifyMail),
        transporter.sendMail(confirmMail),
      ]);
    }

    return NextResponse.json({
      success: true,
      message: 'Message and confirmation email sent!',
      data: saved,
    });
  } catch (err) {
    console.error('POST /api/contact error:', err.message);
    return NextResponse.json(
      { success: false, message: 'Error processing your request.' },
      { status: 500 }
    );
  }
}

export async function PATCH() {
  // Mark all messages as read
  try {
    await connectDB();
    await Contact.updateMany({}, { $set: { read: true } });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('PATCH /api/contact error:', err.message);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
