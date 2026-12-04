import { useApp } from '../context/AppContext.jsx';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import ReminderModal from './ReminderModal.jsx';

export default function Layout({ children }) {
  const { t } = useApp();

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>
      <Navbar />
      <main id="main-content" className="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <ReminderModal />
    </div>
  );
}
