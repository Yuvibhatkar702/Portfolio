import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Certification from '@/models/Certification';

export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    await connectDB();
    const cert = await Certification.findById(id).lean();
    if (!cert) {
      return NextResponse.json({ message: 'Certificate not found' }, { status: 404 });
    }
    return NextResponse.json(cert);
  } catch (err) {
    console.error('GET /api/certifications/[id] error:', err.message);
    return NextResponse.json({ message: 'Invalid certificate ID' }, { status: 400 });
  }
}
