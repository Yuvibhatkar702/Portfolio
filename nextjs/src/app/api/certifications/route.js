import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Certification from '@/models/Certification';

export async function GET() {
  try {
    await connectDB();
    const certs = await Certification.find().lean();
    return NextResponse.json(certs);
  } catch (err) {
    console.error('GET /api/certifications error:', err.message);
    return NextResponse.json([], { status: 200 });
  }
}
