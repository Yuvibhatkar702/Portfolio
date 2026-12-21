import { guard } from '@/lib/guard';
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Contact from '@/models/Contact';

export async function PATCH(request, { params }) {
  const denied = await guard(request);
  if (denied) return denied;
  try {
    const { id } = await params;
    const { read } = await request.json();
    await connectDB();
    const updated = await Contact.findByIdAndUpdate(
      id,
      { $set: { read: Boolean(read) } },
      { new: true }
    ).lean();
    if (!updated) {
      return NextResponse.json({ success: false, message: 'Not found.' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    console.error('PATCH /api/contact/[id] error:', err.message);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const denied = await guard(request);
  if (denied) return denied;
  try {
    const { id } = await params;
    await connectDB();
    await Contact.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('DELETE /api/contact/[id] error:', err.message);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
