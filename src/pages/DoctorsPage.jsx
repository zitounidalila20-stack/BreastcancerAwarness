import { useEffect, useMemo, useState } from 'react';
import {
  Building2,
  Calendar,
  CheckCircle2,
  MapPin,
  RotateCcw,
  Search,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { screeningCenters } from '../data/screeningData.js';
import SectionHeader from '../components/SectionHeader.jsx';
import './DoctorsPage.css';

export default function DoctorsPage() {
  const { language, t } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProvince, setSelectedProvince] = useState('All');

  useEffect(() => {
    setSelectedProvince('All');
  }, [language]);

  const centers = screeningCenters[language];

  const provinces = useMemo(
    () => ['All', ...new Set(centers.map((item) => item.province))],
    [centers]
  );

  const filteredData = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return centers.filter((item) => {
      const matchesSearch =
        !query ||
        item.province.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.organization.toLowerCase().includes(query) ||
        item.program.toLowerCase().includes(query);

      const matchesProvince =
        selectedProvince === 'All' || item.province === selectedProvince;

      return matchesSearch && matchesProvince;
    });
  }, [centers, searchTerm, selectedProvince]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedProvince('All');
  };

  return (
    <div className="page-doctors">
      <section className="section">
        <div className="container">
          <SectionHeader
            as="h1"
            eyebrow={t.doctors.eyebrow}
            title={t.doctors.title}
            subtitle={t.doctors.subtitle}
          />

          {/* Filter Toolbar */}
          <div className="directory-controls card">
            <div className="directory-search">
              <Search size={18} aria-hidden="true" />
              <label htmlFor="screening-search" className="sr-only">
                {t.doctors.searchPlaceholder}
              </label>
              <input
                id="screening-search"
                type="search"
                placeholder={t.doctors.searchPlaceholder}
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>

            <div className="directory-filter">
              <label htmlFor="province-select">{t.doctors.provinceFilterLabel}</label>
              <select
                id="province-select"
                value={selectedProvince}
                onChange={(event) => setSelectedProvince(event.target.value)}
              >
                {provinces.map((province) => (
                  <option key={province} value={province}>
                    {province === 'All' ? t.doctors.allProvinces : province}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="directory-meta">
            <p>
              {t.doctors.showingPrefix} <strong>{filteredData.length}</strong>{' '}
              {t.doctors.ofText} <strong>{centers.length}</strong>{' '}
              {t.doctors.programsLabel}
            </p>
            {(searchTerm || selectedProvince !== 'All') && (
              <button type="button" className="btn btn-ghost" onClick={resetFilters}>
                <RotateCcw size={15} aria-hidden="true" />
                <span>{t.doctors.resetFilters}</span>
              </button>
            )}
          </div>

          {filteredData.length > 0 ? (
            <div className="screening-grid">
              {filteredData.map((item) => (
                <article key={item.id} className="center-card card card-interactive">
                  <div className="center-card__header">
                    <h2 className="center-card__title">{item.program}</h2>
                    <span className="province-pill">
                      <MapPin size={14} aria-hidden="true" />
                      <span>{item.province}</span>
                    </span>
                  </div>

                  <dl className="center-card__details">
                    <div className="detail-row">
                      <dt>
                        <Building2 size={16} aria-hidden="true" />
                        <span>{t.doctors.orgLabel}:</span>
                      </dt>
                      <dd>{item.organization}</dd>
                    </div>
                    <div className="detail-row">
                      <dt>
                        <Users size={16} aria-hidden="true" />
                        <span>{t.doctors.beneficiariesLabel}:</span>
                      </dt>
                      <dd>{item.beneficiaries}</dd>
                    </div>
                    <div className="detail-row">
                      <dt>
                        <MapPin size={16} aria-hidden="true" />
                        <span>{t.doctors.locationLabel}:</span>
                      </dt>
                      <dd>{item.location}</dd>
                    </div>
                  </dl>

                  <p className="center-card__desc">{item.details}</p>

                  <div className="center-card__footer">
                    <Calendar size={15} aria-hidden="true" />
                    <span>{t.doctors.campaignBadge}</span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-directory card">
              <h3>{t.doctors.noResultsTitle}</h3>
              <p>{t.doctors.noResultsText}</p>
              <button type="button" className="btn btn-secondary" onClick={resetFilters}>
                <RotateCcw size={16} aria-hidden="true" />
                <span>{t.doctors.resetFilters}</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Screening Preparation & Octobre Rose Info */}
      <section className="section section-tinted">
        <div className="container screening-guidance-grid">
          <article className="prep-card card">
            <h2 className="font-display">{t.doctors.prepTitle}</h2>
            <ul className="prep-card__list">
              {t.doctors.prepTips.map((tip) => (
                <li key={tip}>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="campaign-card card">
            <span className="eyebrow">{t.siteName}</span>
            <h2 className="font-display">{t.doctors.infoTitle}</h2>
            <p>{t.doctors.infoText}</p>
          </article>
        </div>
      </section>
    </div>
  );
}
