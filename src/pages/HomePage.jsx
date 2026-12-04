import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CalendarHeart,
  CheckCircle2,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import heroPhoto from '../pictures/herobreastcancer.png';
import menCancerImg from '../pictures/mencancer.png';
import './HomePage.css';

const pillarIcons = [ShieldCheck, BookOpen, MapPin];
const supportIcons = [HeartHandshake, MapPin, Sparkles];

export default function HomePage() {
  const { t, openReminder } = useApp();

  return (
    <>
      {/* Editorial Hero */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">{t.home.eyebrow}</span>
            <h1 className="hero-copy__title font-display">{t.home.heroTitle}</h1>
            <p className="hero-copy__subtitle">{t.home.heroSubtitle}</p>

            <div className="hero-copy__actions">
              <Link to="/selfexam" className="btn btn-primary">
                <span>{t.home.heroPrimaryCta}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/doctors" className="btn btn-secondary">
                <MapPin size={17} aria-hidden="true" />
                <span>{t.home.heroSecondaryCta}</span>
              </Link>
            </div>

            <dl className="hero-stats">
              {t.home.heroStats.map((stat) => (
                <div key={stat.label} className="hero-stat">
                  <dt className="hero-stat__value font-display">{stat.value}</dt>
                  <dd className="hero-stat__label">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero-media">
            <div className="hero-media__frame">
              <img
                src={heroPhoto}
                alt="Women supporting each other in pink for breast cancer awareness"
                className="hero-media__img"
              />
              <div className="hero-media__badge">
                <HeartHandshake size={20} aria-hidden="true" />
                <div>
                  <strong>{t.home.heroCaptionTitle}</strong>
                  <span>{t.home.heroCaptionText}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why October Rose */}
      <section id="why-october-rose" className="section section-tinted">
        <div className="container">
          <SectionHeader
            eyebrow={t.home.whyEyebrow}
            title={t.home.whyTitle}
            subtitle={t.home.whyDescription}
          />

          <div className="pillars-grid">
            {t.home.whyPillars.map((pillar, index) => {
              const Icon = pillarIcons[index] || ShieldCheck;
              return (
                <article key={pillar.title} className="pillar-card card">
                  <div className="pillar-card__icon">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3 className="pillar-card__title">{pillar.title}</h3>
                  <p className="pillar-card__desc">{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Male Breast Cancer Awareness Spotlight */}
      <section className="section">
        <div className="container">
          <div className="spotlight-card card">
            <div className="spotlight-card__media">
              <img
                src={menCancerImg}
                alt="Men participating in a breast cancer awareness support circle wearing pink ribbons"
                className="spotlight-card__img"
                loading="lazy"
              />
            </div>

            <div className="spotlight-card__body">
              <span className="eyebrow">{t.home.maleEyebrow}</span>
              <h2 className="spotlight-card__title font-display">{t.home.maleTitle}</h2>
              <p className="spotlight-card__lead">{t.home.maleHighlight}</p>
              <p className="spotlight-card__desc">{t.home.maleDescription}</p>

              <ul className="spotlight-card__signs">
                {t.home.maleSigns.map((sign) => (
                  <li key={sign}>
                    <CheckCircle2 size={17} aria-hidden="true" />
                    <span>{sign}</span>
                  </li>
                ))}
              </ul>

              <div className="spotlight-card__cta">
                <Link to="/facts" className="btn btn-primary">
                  <span>{t.home.maleCta}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support & Resources */}
      <section className="section section-tinted">
        <div className="container">
          <SectionHeader
            eyebrow={t.home.supportEyebrow}
            title={t.home.supportTitle}
            subtitle={t.home.supportSubtitle}
          />

          <div className="support-grid">
            {t.home.supportCards.map((item, index) => {
              const Icon = supportIcons[index] || HeartHandshake;
              return (
                <article key={item.title} className="support-card card card-interactive">
                  <div className="support-card__icon">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3 className="support-card__title">{item.title}</h3>
                  <p className="support-card__desc">{item.description}</p>
                  <div className="support-card__footer">
                    <Link to={item.to} className="btn btn-secondary">
                      <span>{item.cta}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Action Banner */}
      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner__copy">
              <h2 className="cta-banner__title font-display">{t.home.ctaBannerTitle}</h2>
              <p className="cta-banner__text">{t.home.ctaBannerText}</p>
            </div>
            <div className="cta-banner__actions">
              <Link to="/faq" className="btn btn-primary">
                <span>{t.home.ctaQuizBtn}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <button type="button" className="btn btn-secondary" onClick={openReminder}>
                <CalendarHeart size={17} aria-hidden="true" />
                <span>{t.home.ctaReminderBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
