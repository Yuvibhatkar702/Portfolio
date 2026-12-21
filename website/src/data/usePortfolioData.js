import { useEffect, useState } from 'react';
import {
  loadPortfolioData,
  savePortfolioData,
  resetPortfolioData,
} from '../data/portfolioStore';

export function usePortfolioData() {
  const [data, setData] = useState(() => loadPortfolioData());

  useEffect(() => {
    const sync = () => setData(loadPortfolioData());
    window.addEventListener('portfolio-data-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('portfolio-data-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const updateData = (updater) => {
    setData((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      return savePortfolioData(next);
    });
  };

  const resetData = () => {
    const fresh = resetPortfolioData();
    setData(fresh);
  };

  return { data, updateData, resetData };
}
