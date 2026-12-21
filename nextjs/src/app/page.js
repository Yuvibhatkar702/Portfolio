import PortfolioClient from '@/components/PortfolioClient';
import { connectDB } from '@/lib/mongodb';
import Portfolio from '@/models/Portfolio';
import { DEFAULT_PORTFOLIO, reindex } from '@/data/defaultPortfolio';

export const dynamic = 'force-dynamic';

async function getPortfolioData() {
  try {
    await connectDB();
    let doc = await Portfolio.findOne({ key: 'main' }).lean();
    if (!doc) {
      doc = await Portfolio.create({ key: 'main', ...DEFAULT_PORTFOLIO });
      doc = doc.toObject();
    }
    return {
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
    };
  } catch (err) {
    console.warn('SSR Portfolio fetch fallback (using defaults):', err.message);
    return DEFAULT_PORTFOLIO;
  }
}

export default async function HomePage() {
  const initialData = await getPortfolioData();
  return <PortfolioClient initialData={initialData} />;
}
