import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const { t } = useApp();

  useEffect(() => {
    const titleMap = {
      '/': t.meta.home,
      '/selfexam': t.meta.selfExam,
      '/facts': t.meta.facts,
      '/faq': t.meta.faq,
      '/doctors': t.meta.doctors,
      '/aboutus': t.meta.about,
    };

    document.title = titleMap[pathname] || t.meta.notFound;

    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash, t]);

  return null;
}
