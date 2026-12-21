import PortfolioClient from '@/components/PortfolioClient';
import { DEFAULT_PORTFOLIO } from '@/data/defaultPortfolio';

export default function HomePage() {
  const { github, linkedin } = DEFAULT_PORTFOLIO.profile;
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Yuvraj Bhatkar',
    jobTitle: 'Software Engineer',
    url: 'https://yuvibhatkar702.github.io/Portfolio/',
    sameAs: [github, linkedin],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, '\\u003c')
      }} />
      <PortfolioClient initialData={DEFAULT_PORTFOLIO} />
    </>
  );
}
