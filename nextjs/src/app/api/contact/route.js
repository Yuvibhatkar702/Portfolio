import { guard } from '@/lib/guard';
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { connectDB } from '@/lib/mongodb';
import Contact from '@/models/Contact';

export async function GET(request) {
  const denied = await guard(request);
  if (denied) return denied;
  try {
    await connectDB();
    const messages = await Contact.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(messages);
  } catch (err) {
    console.error('GET /api/contact error:', err.message);
    return NextResponse.json({ success: false }, { status: 503 });
  }
}

export async function POST(request) {
  try {
    const { name, email, message } = await request.json();
    if (![name,email,message].every(v => typeof v === 'string' && v.trim()) ||
        name.length > 100 || message.length > 3000 || email.length > 254 ||
        !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: 'All fields are required.' },
        { status: 400 }
      );
    }

    await connectDB();
    await Contact.create({ name, email, message });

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
        text: [name, email, message].join('\n\n'),
      };
      await transporter.sendMail(notifyMail).catch(() => console.warn('Notification failed'));
    }

    return NextResponse.json({
      success: true,
      message: 'Message received.',
    });
  } catch (err) {
    console.error('POST /api/contact error:', err.message);
    return NextResponse.json(
      { success: false, message: 'Error processing your request.' },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  const denied = await guard(request);
  if (denied) return denied;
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
