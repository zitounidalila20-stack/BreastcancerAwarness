import { BookOpen, Calendar, ExternalLink, GraduationCap, HeartHandshake, Users } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import sescLogo from '../pictures/sesclogo.png';
import './AboutUsPage.css';

const aboutIcons = [BookOpen, HeartHandshake, Users];

export default function AboutUsPage() {
  const { t } = useApp();

  return (
    <div className="page-about">
      <section className="section">
        <div className="container">
          <SectionHeader
            as="h1"
            eyebrow={t.about.eyebrow}
            title={t.about.title}
            subtitle={t.about.subtitle}
          />

          <div className="about-hero-card card">
            <div className="about-hero-card__logo-wrap">
              <img
                src={sescLogo}
                alt="Setifian Scientific Club (SeSC) emblem"
                className="about-hero-card__logo"
                width={180}
                height={180}
              />
            </div>

            <div className="about-hero-card__content">
              <h2 className="about-hero-card__title font-display">{t.about.storyTitle}</h2>
              <p className="about-hero-card__text">{t.about.storyText}</p>

              <dl className="about-meta-grid">
                <div className="about-meta-item">
                  <dt>
                    <Calendar size={15} aria-hidden="true" />
                    <span>{t.about.foundedLabel}</span>
                  </dt>
                  <dd>{t.about.foundedValue}</dd>
                </div>
                <div className="about-meta-item">
                  <dt>
                    <GraduationCap size={15} aria-hidden="true" />
                    <span>{t.about.universityLabel}</span>
                  </dt>
                  <dd>{t.about.universityValue}</dd>
                </div>
                <div className="about-meta-item">
                  <dt>
                    <HeartHandshake size={15} aria-hidden="true" />
                    <span>{t.about.missionLabel}</span>
                  </dt>
                  <dd>{t.about.missionValue}</dd>
                </div>
              </dl>

              <div className="about-hero-card__cta">
                <a
                  href="https://linktr.ee/setifian.scientific.club"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>{t.about.ctaText}</span>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <div className="about-pillars-grid">
            {t.about.pillars.map((pillar, index) => {
              const Icon = aboutIcons[index] || BookOpen;
              return (
                <article key={pillar.title} className="about-pillar-card card">
                  <div className="about-pillar-card__icon">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
