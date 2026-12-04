import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Globe2, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import {
  algeriaStatsCards,
  casesTrendSeries,
  chartLabels,
  deathsTrendSeries,
  globalHighlightMetrics,
} from '../data/statsData.js';
import SectionHeader from '../components/SectionHeader.jsx';
import TrendChart from '../components/TrendChart.jsx';
import './FactsStatsPage.css';

export default function FactsStatsPage() {
  const { language, t } = useApp();

  const metrics = globalHighlightMetrics[language];
  const labels = chartLabels[language];
  const algeriaCards = algeriaStatsCards[language];

  return (
    <div className="page-facts">
      <section className="section">
        <div className="container">
          <SectionHeader
            as="h1"
            eyebrow={t.facts.eyebrow}
            title={t.facts.title}
            subtitle={t.facts.subtitle}
          />

          <div className="metrics-grid">
            {metrics.map((item) => (
              <div
                key={item.label}
                className={`metric-card card ${item.accent ? 'metric-card--accent' : ''}`}
              >
                <strong className="metric-card__value font-display">{item.value}</strong>
                <span className="metric-card__label">{item.label}</span>
              </div>
            ))}
          </div>

          <article className="global-summary card">
            <div className="global-summary__header">
              <Globe2 size={22} aria-hidden="true" />
              <h2>{t.facts.globalSectionTitle}</h2>
            </div>
            <p>{t.facts.globalBody1}</p>
            <p>{t.facts.globalBody2}</p>
          </article>
        </div>
      </section>

      {/* Interactive Trend Charts */}
      <section className="section section-tinted">
        <div className="container">
          <div className="charts-intro">
            <div className="charts-intro__title-row">
              <BarChart3 size={22} aria-hidden="true" />
              <h2 className="font-display">{t.facts.chartsTitle}</h2>
            </div>
            <p>{t.facts.chartsSubtitle}</p>
          </div>

          <div className="charts-grid">
            <TrendChart
              title={labels.casesTitle}
              yAxisLabel={labels.casesYAxis}
              unitLabel={labels.casesUnit}
              sourceLabel={labels.casesSource}
              series={casesTrendSeries}
              minValue={1.4}
              maxValue={3.4}
            />
            <TrendChart
              title={labels.deathsTitle}
              yAxisLabel={labels.deathsYAxis}
              unitLabel={labels.deathsUnit}
              sourceLabel={labels.deathsSource}
              series={deathsTrendSeries}
              minValue={0.4}
              maxValue={1.2}
            />
          </div>
        </div>
      </section>

      {/* Algeria Epidemiology */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow={t.facts.algeriaEyebrow}
            title={t.facts.algeriaTitle}
            subtitle={t.facts.algeriaSubtitle}
          />

          <div className="algeria-grid">
            {algeriaCards.map((card) => (
              <article key={card.title} className="algeria-card card">
                <span className="algeria-card__metric font-display">{card.metric}</span>
                <h3 className="algeria-card__title">{card.title}</h3>
                <p className="algeria-card__desc">{card.description}</p>
                <p className="algeria-card__source">{card.source}</p>
              </article>
            ))}
          </div>

          <div className="facts-cta card">
            <div>
              <h2 className="font-display">{t.facts.ctaTitle}</h2>
              <p>{t.facts.ctaText}</p>
            </div>
            <div className="facts-cta__actions">
              <Link to="/selfexam" className="btn btn-primary">
                <span>{t.facts.ctaSelfExam}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/doctors" className="btn btn-secondary">
                <MapPin size={17} aria-hidden="true" />
                <span>{t.facts.ctaScreening}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
