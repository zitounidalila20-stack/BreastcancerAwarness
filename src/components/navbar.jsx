import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CalendarHeart, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import logoImg from '../pictures/logo.png';
import './Navbar.css';

export default function Navbar() {
  const { theme, toggleTheme, toggleLanguage, openReminder, t } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const navLinks = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/selfexam', label: t.nav.selfExam },
    { to: '/facts', label: t.nav.facts },
    { to: '/faq', label: t.nav.faq },
    { to: '/doctors', label: t.nav.doctors },
    { to: '/aboutus', label: t.nav.about },
  ];

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand-link">
          <img
            src={logoImg}
            alt="Octobre Rose ribbon logo"
            className="brand-link__logo"
            width={40}
            height={40}
          />
          <span className="brand-link__text font-display">{t.siteName}</span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <ul className="desktop-nav__list">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `desktop-nav__link ${isActive ? 'is-active' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={t.nav.toggleTheme}
            title={t.nav.toggleTheme}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button
            type="button"
            className="lang-btn"
            onClick={toggleLanguage}
            aria-label={t.nav.switchLang}
            title={t.nav.switchLang}
          >
            <Globe size={16} aria-hidden="true" />
            <span>{t.nav.langLabel}</span>
          </button>

          <button
            type="button"
            className="icon-btn icon-btn--accent"
            onClick={openReminder}
            aria-label={t.nav.openReminder}
            title={t.nav.openReminder}
          >
            <CalendarHeart size={18} />
          </button>

          <button
            type="button"
            className="icon-btn mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-drawer"
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className="mobile-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <nav
        id="mobile-drawer"
        className={`mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileMenuOpen}
      >
        <ul className="mobile-drawer__list">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                tabIndex={mobileMenuOpen ? 0 : -1}
                className={({ isActive }) =>
                  `mobile-drawer__link ${isActive ? 'is-active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
