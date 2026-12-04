import { useEffect } from 'react';
import { CalendarCheck, CalendarPlus, CheckCircle2, Trash2, X } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import './ReminderModal.css';

function addDays(dateStr, days) {
  const date = new Date(`${dateStr}T09:00:00`);
  if (Number.isNaN(date.getTime())) return null;
  date.setDate(date.getDate() + days);
  return date;
}

function formatReadableDate(dateStrOrObj, language) {
  const date =
    typeof dateStrOrObj === 'string'
      ? new Date(`${dateStrOrObj}T09:00:00`)
      : dateStrOrObj;
  if (!date || Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(language === 'fr' ? 'fr-FR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

function formatIcsDate(date) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}${mm}${dd}`;
}

export default function ReminderModal() {
  const {
    isReminderOpen,
    closeReminder,
    lastCheckDate,
    setLastCheckDate,
    language,
    t,
  } = useApp();

  useEffect(() => {
    if (!isReminderOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeReminder();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isReminderOpen, closeReminder]);

  if (!isReminderOpen) return null;

  const todayIso = new Date().toISOString().split('T')[0];
  const nextCheckDate = lastCheckDate ? addDays(lastCheckDate, 30) : addDays(todayIso, 30);

  const handleLogToday = () => {
    setLastCheckDate(todayIso);
  };

  const handleDownloadIcs = () => {
    const targetDate = nextCheckDate || new Date();
    const startStamp = formatIcsDate(targetDate);
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//OctobreRoseAlgeria//SelfExamReminder//EN',
      'BEGIN:VEVENT',
      `UID:octobre-rose-selfexam-${startStamp}@octobrerose.dz`,
      `DTSTAMP:${startStamp}T090000Z`,
      `DTSTART;VALUE=DATE:${startStamp}`,
      'RRULE:FREQ=MONTHLY',
      `SUMMARY:${language === 'fr' ? 'Rappel autopalpation — Octobre Rose' : 'Monthly Breast Self-Exam — Octobre Rose'}`,
      `DESCRIPTION:${language === 'fr' ? 'Prenez 5 minutes pour votre autopalpation mensuelle.' : 'Take 5 minutes for your monthly breast self-exam check.'}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'octobre-rose-monthly-self-exam.ics';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="modal-overlay"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeReminder();
        }
      }}
    >
      <div
        className="reminder-modal card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reminder-modal-title"
      >
        <div className="reminder-modal__header">
          <div className="reminder-modal__title-wrap">
            <CalendarCheck size={22} className="reminder-modal__icon" aria-hidden="true" />
            <h2 id="reminder-modal-title" className="reminder-modal__title font-display">
              {t.reminder.title}
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={closeReminder}
            aria-label={t.nav.closeMenu}
          >
            <X size={18} />
          </button>
        </div>

        <p className="reminder-modal__subtitle">{t.reminder.subtitle}</p>

        <div className="reminder-modal__status-grid">
          <div className="status-tile">
            <span className="status-tile__label">{t.reminder.lastCheckLabel}</span>
            <strong className="status-tile__value">
              {lastCheckDate
                ? formatReadableDate(lastCheckDate, language)
                : t.reminder.notLogged}
            </strong>
          </div>

          <div className="status-tile status-tile--accent">
            <span className="status-tile__label">{t.reminder.nextCheckLabel}</span>
            <strong className="status-tile__value">
              {formatReadableDate(nextCheckDate, language)}
            </strong>
          </div>
        </div>

        <div className="reminder-modal__date-input">
          <label htmlFor="self-exam-date-picker">{t.reminder.lastCheckLabel}</label>
          <input
            id="self-exam-date-picker"
            type="date"
            max={todayIso}
            value={lastCheckDate}
            onChange={(event) => setLastCheckDate(event.target.value)}
          />
        </div>

        <div className="reminder-modal__actions">
          <button type="button" className="btn btn-primary" onClick={handleLogToday}>
            <CheckCircle2 size={17} aria-hidden="true" />
            <span>{t.reminder.logTodayBtn}</span>
          </button>

          <button type="button" className="btn btn-secondary" onClick={handleDownloadIcs}>
            <CalendarPlus size={17} aria-hidden="true" />
            <span>{t.reminder.downloadIcsBtn}</span>
          </button>

          {lastCheckDate && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setLastCheckDate('')}
            >
              <Trash2 size={16} aria-hidden="true" />
              <span>{t.reminder.clearBtn}</span>
            </button>
          )}
        </div>

        <div className="reminder-modal__checklist">
          <h3>{t.reminder.checklistTitle}</h3>
          <ul>
            {t.reminder.checklistItems.map((item) => (
              <li key={item}>
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="reminder-modal__privacy">{t.reminder.savedNotice}</p>
        </div>
      </div>
    </div>
  );
}
