import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Circle,
  Info,
  Stethoscope,
} from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { selfExamSteps, warningSigns } from '../data/selfExamData.js';
import SectionHeader from '../components/SectionHeader.jsx';
import './SelfExamPage.css';

export default function SelfExamPage() {
  const { language, t } = useApp();
  const [reviewedSteps, setReviewedSteps] = useState([]);

  const steps = selfExamSteps[language];
  const signs = warningSigns[language];

  const toggleStepReviewed = (id) => {
    setReviewedSteps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="page-selfexam">
      <section className="section">
        <div className="container">
          <SectionHeader
            as="h1"
            eyebrow={t.selfExam.eyebrow}
            title={t.selfExam.title}
            subtitle={t.selfExam.subtitle}
          />

          <div className="callout selfexam-disclaimer">
            <Info size={20} className="callout-icon" aria-hidden="true" />
            <div>
              <strong>{t.selfExam.disclaimerTitle}: </strong>
              <span>{t.selfExam.disclaimerText}</span>
            </div>
          </div>

          {/* Video Walkthrough */}
          <div className="video-card card">
            <div className="video-card__header">
              <h2>{t.selfExam.videoTitle}</h2>
              <p>{t.selfExam.videoCaption}</p>
            </div>
            <div className="video-embed">
              <iframe
                src="https://www.youtube.com/embed/-ygucOBbKJA?si=fDcZDth5HxkWtvWw"
                title={t.selfExam.videoTitle}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Interactive Guide */}
      <section className="section section-tinted">
        <div className="container">
          <SectionHeader
            eyebrow={t.selfExam.stepsEyebrow}
            title={t.selfExam.stepsTitle}
            subtitle={t.selfExam.stepsSubtitle}
          />

          <div className="steps-progress-bar card" aria-live="polite">
            <div className="steps-progress-bar__meta">
              <span>{t.selfExam.progressLabel}</span>
              <strong>
                {reviewedSteps.length} / {steps.length}
              </strong>
            </div>
            <div className="steps-progress-bar__track">
              <div
                className="steps-progress-bar__fill"
                style={{ width: `${(reviewedSteps.length / steps.length) * 100}%` }}
              />
            </div>
          </div>

          <ol className="steps-list">
            {steps.map((step) => {
              const isReviewed = reviewedSteps.includes(step.id);
              return (
                <li
                  key={step.id}
                  className={`step-card card ${isReviewed ? 'is-reviewed' : ''}`}
                >
                  <div className="step-card__badge" aria-hidden="true">
                    {step.stepNumber}
                  </div>
                  <div className="step-card__content">
                    <div className="step-card__top">
                      <div>
                        <h3 className="step-card__title">{step.title}</h3>
                        <p className="step-card__summary">{step.summary}</p>
                      </div>
                      <button
                        type="button"
                        className={`step-check-btn ${isReviewed ? 'is-checked' : ''}`}
                        onClick={() => toggleStepReviewed(step.id)}
                        aria-pressed={isReviewed}
                      >
                        {isReviewed ? (
                          <CheckCircle2 size={17} aria-hidden="true" />
                        ) : (
                          <Circle size={17} aria-hidden="true" />
                        )}
                        <span>
                          {isReviewed ? t.selfExam.reviewed : t.selfExam.markReviewed}
                        </span>
                      </button>
                    </div>
                    <p className="step-card__desc">{step.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Warning Signs & Clinical Note */}
      <section className="section">
        <div className="container selfexam-bottom-grid">
          <article className="warnings-card card">
            <div className="warnings-card__header">
              <AlertCircle size={22} aria-hidden="true" />
              <h2>{t.selfExam.warningsTitle}</h2>
            </div>
            <p className="warnings-card__subtitle">{t.selfExam.warningsSubtitle}</p>
            <ul className="warnings-card__list">
              {signs.map((sign) => (
                <li key={sign}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="clinical-card card">
            <div className="clinical-card__icon">
              <Stethoscope size={24} aria-hidden="true" />
            </div>
            <h2 className="clinical-card__title font-display">{t.selfExam.faqTitle}</h2>
            <p className="clinical-card__desc">{t.selfExam.faqDescription}</p>
            <Link to="/doctors" className="btn btn-primary">
              <span>{t.selfExam.ctaDoctors}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </article>
        </div>
      </section>
    </div>
  );
}
