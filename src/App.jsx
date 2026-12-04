import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext.jsx';
import Layout from './components/Layout.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';

const SelfExamPage = lazy(() => import('./pages/SelfExamPage.jsx'));
const FactsStatsPage = lazy(() => import('./pages/FactsStatsPage.jsx'));
const FaqQuizPage = lazy(() => import('./pages/FaqQuizPage.jsx'));
const DoctorsPage = lazy(() => import('./pages/DoctorsPage.jsx'));
const AboutUsPage = lazy(() => import('./pages/AboutUsPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

function PageFallback() {
  return (
    <div
      className="container"
      style={{
        paddingBlock: '5rem',
        textAlign: 'center',
        color: 'var(--text-muted)',
      }}
      role="status"
      aria-live="polite"
    >
      Loading...
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <ScrollToTop />
      <Layout>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/selfexam" element={<SelfExamPage />} />
            <Route path="/facts" element={<FactsStatsPage />} />
            <Route path="/faq" element={<FaqQuizPage />} />
            <Route path="/doctors" element={<DoctorsPage />} />
            <Route path="/aboutus" element={<AboutUsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </AppProvider>
  );
}
