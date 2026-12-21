import { guard } from '@/lib/guard';
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Portfolio from '@/models/Portfolio';
import { DEFAULT_PORTFOLIO, reindex } from '@/data/defaultPortfolio';

export async function GET() {
  try {
    await connectDB();
    let doc = await Portfolio.findOne({ key: 'main' }).lean();
    if (!doc) {
      doc = await Portfolio.create({ key: 'main', ...DEFAULT_PORTFOLIO });
      doc = doc.toObject();
    }
    return NextResponse.json({
      profile: { ...DEFAULT_PORTFOLIO.profile, ...(doc.profile || {}) },
      stats: doc.stats?.length ? doc.stats : DEFAULT_PORTFOLIO.stats,
      capabilities: doc.capabilities?.length
        ? reindex(doc.capabilities)
        : DEFAULT_PORTFOLIO.capabilities,
      projects: doc.projects?.length
        ? reindex(doc.projects)
        : DEFAULT_PORTFOLIO.projects,
      experiences: doc.experiences?.length
        ? doc.experiences
        : DEFAULT_PORTFOLIO.experiences,
      education: doc.education?.length ? doc.education : DEFAULT_PORTFOLIO.education,
      achievement: { ...DEFAULT_PORTFOLIO.achievement, ...(doc.achievement || {}) },
      source: 'mongodb',
    });
  } catch (err) {
    console.warn('GET /api/portfolio fallback:', err.message);
    return NextResponse.json({ ...DEFAULT_PORTFOLIO, source: 'fallback' });
  }
}

export async function PUT(request) {
  const denied = await guard(request);
  if (denied) return denied;
  try {
    const body = await request.json();
    await connectDB();

    const payload = {
      key: 'main',
      profile: body.profile || DEFAULT_PORTFOLIO.profile,
      stats: body.stats || DEFAULT_PORTFOLIO.stats,
      capabilities: reindex(body.capabilities || DEFAULT_PORTFOLIO.capabilities),
      projects: reindex(body.projects || DEFAULT_PORTFOLIO.projects),
      experiences: body.experiences || DEFAULT_PORTFOLIO.experiences,
      education: body.education || DEFAULT_PORTFOLIO.education,
      achievement: body.achievement || DEFAULT_PORTFOLIO.achievement,
    };

    const updated = await Portfolio.findOneAndUpdate(
      { key: 'main' },
      { $set: payload },
      { new: true, upsert: true }
    ).lean();

    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    console.error('PUT /api/portfolio error:', err.message);
    return NextResponse.json(
      { success: false, message: 'Failed to save portfolio data.' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const denied = await guard(request);
  if (denied) return denied;
  // Reset portfolio back to default seed values
  try {
    await connectDB();
    const updated = await Portfolio.findOneAndUpdate(
      { key: 'main' },
      { $set: { key: 'main', ...DEFAULT_PORTFOLIO } },
      { new: true, upsert: true }
    ).lean();
    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    console.error('POST /api/portfolio reset error:', err.message);
    return NextResponse.json(
      { success: false, message: 'Failed to reset portfolio data.' },
      { status: 500 }
    );
  }
}
