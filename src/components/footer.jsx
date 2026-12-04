import { Link } from 'react-router-dom';
import { Facebook, HeartHandshake, Instagram, Mail, Twitter } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import './Footer.css';

export default function Footer() {
  const { t } = useApp();

  const quickLinks = [
    { to: '/', label: t.nav.home },
    { to: '/selfexam', label: t.nav.selfExam },
    { to: '/facts', label: t.nav.facts },
    { to: '/faq', label: t.nav.faq },
    { to: '/doctors', label: t.nav.doctors },
    { to: '/aboutus', label: t.nav.about },
  ];

  const socialLinks = [
    { href: 'https://facebook.com', label: 'Facebook', Icon: Facebook },
    { href: 'https://instagram.com', label: 'Instagram', Icon: Instagram },
    { href: 'https://twitter.com', label: 'Twitter', Icon: Twitter },
  ];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <h3 className="site-footer__heading font-display">
              <HeartHandshake size={20} className="site-footer__heart" aria-hidden="true" />
              <span>{t.siteFullName}</span>
            </h3>
            <p className="site-footer__mission">{t.footer.mission}</p>
            <p className="site-footer__disclaimer">{t.footer.disclaimer}</p>
          </div>

          <div className="site-footer__column">
            <h4 className="site-footer__subheading">{t.footer.quickLinksTitle}</h4>
            <ul className="site-footer__links">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="site-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__column">
            <h4 className="site-footer__subheading">{t.footer.contactTitle}</h4>
            <a href="mailto:support@octobrerose.dz" className="site-footer__email">
              <Mail size={16} aria-hidden="true" />
              <span>support@octobrerose.dz</span>
            </a>

            <div className="site-footer__socials">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="site-footer__social-btn"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
