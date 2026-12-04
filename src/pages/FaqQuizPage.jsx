import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Search,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { mythsData, quizData } from '../data/faqQuizData.js';
import SectionHeader from '../components/SectionHeader.jsx';
import './FaqQuizPage.css';

export default function FaqQuizPage() {
  const { language, t } = useApp();

  const [mythQuery, setMythQuery] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);

  const myths = mythsData[language];
  const questions = quizData[language];

  const filteredMyths = useMemo(() => {
    const query = mythQuery.trim().toLowerCase();
    if (!query) return myths;
    return myths.filter(
      (item) =>
        item.myth.toLowerCase().includes(query) ||
        item.fact.toLowerCase().includes(query)
    );
  }, [myths, mythQuery]);

  const activeQ = questions[currentQuestion];

  const handleAnswerSelect = (index) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    const isCorrect = index === activeQ.correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    setAnsweredQuestions((prev) => [
      ...prev,
      {
        questionIndex: currentQuestion,
        selected: index,
        correct: activeQ.correctAnswer,
        isCorrect,
      },
    ]);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnsweredQuestions([]);
  };

  const percentage = Math.round((score / questions.length) * 100);

  const getResultMessage = () => {
    if (score === questions.length) return t.faq.resultMessages.perfect;
    if (score >= questions.length * 0.7) return t.faq.resultMessages.great;
    if (score >= questions.length * 0.5) return t.faq.resultMessages.good;
    return t.faq.resultMessages.keepGoing;
  };

  return (
    <div className="page-faq">
      {/* Myths vs Facts */}
      <section className="section">
        <div className="container">
          <SectionHeader
            as="h1"
            eyebrow={t.faq.eyebrow}
            title={t.faq.title}
            subtitle={t.faq.subtitle}
          />

          <div className="myths-toolbar">
            <h2 className="myths-toolbar__heading font-display">{t.faq.mythsTitle}</h2>
            <div className="myths-search">
              <Search size={17} aria-hidden="true" />
              <label htmlFor="myth-search-input" className="sr-only">
                {t.faq.mythsSearchPlaceholder}
              </label>
              <input
                id="myth-search-input"
                type="search"
                value={mythQuery}
                onChange={(event) => setMythQuery(event.target.value)}
                placeholder={t.faq.mythsSearchPlaceholder}
              />
            </div>
          </div>

          {filteredMyths.length > 0 ? (
            <div className="myths-grid">
              {filteredMyths.map((item) => (
                <article key={item.myth} className="myth-fact-card card">
                  <div className="myth-fact-card__myth">
                    <span className="pill-badge pill-badge--myth">
                      <XCircle size={14} aria-hidden="true" />
                      {t.faq.mythLabel}
                    </span>
                    <p>{item.myth}</p>
                  </div>
                  <div className="myth-fact-card__fact">
                    <span className="pill-badge pill-badge--fact">
                      <CheckCircle2 size={14} aria-hidden="true" />
                      {t.faq.factLabel}
                    </span>
                    <p>{item.fact}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state card">
              <p>{t.faq.noMythsFound}</p>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Quiz */}
      <section id="quiz" className="section section-tinted">
        <div className="container">
          <SectionHeader
            eyebrow={t.faq.quizEyebrow}
            title={t.faq.quizTitle}
            subtitle={t.faq.quizSubtitle}
          />

          {!showResult ? (
            <div className="quiz-shell">
              <div className="quiz-progress-card card">
                <div className="quiz-progress-card__meta">
                  <span>
                    {t.faq.questionOf} {currentQuestion + 1} {t.faq.of} {questions.length}
                  </span>
                  <strong>
                    {t.faq.scoreLabel}: {score}
                  </strong>
                </div>
                <div className="quiz-progress-bar">
                  <div
                    className="quiz-progress-bar__fill"
                    style={{
                      width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <div className="quiz-card card">
                <div className="quiz-card__question-wrap">
                  <HelpCircle size={22} className="quiz-card__icon" aria-hidden="true" />
                  <h3 className="quiz-card__question">{activeQ.question}</h3>
                </div>

                <div className="quiz-options">
                  {activeQ.options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrectOption = index === activeQ.correctAnswer;

                    let stateClass = '';
                    if (selectedAnswer !== null) {
                      if (isCorrectOption) {
                        stateClass = 'is-correct';
                      } else if (isSelected) {
                        stateClass = 'is-incorrect';
                      }
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        className={`quiz-option ${stateClass}`}
                        onClick={() => handleAnswerSelect(index)}
                        disabled={selectedAnswer !== null}
                      >
                        <span className="quiz-option__letter">
                          {String.fromCharCode(65 + index)}
                        </span>
                        <span className="quiz-option__text">{option}</span>
                      </button>
                    );
                  })}
                </div>

                {selectedAnswer !== null && (
                  <div
                    className={`quiz-feedback ${
                      selectedAnswer === activeQ.correctAnswer
                        ? 'quiz-feedback--correct'
                        : 'quiz-feedback--incorrect'
                    }`}
                    role="status"
                  >
                    <div className="quiz-feedback__header">
                      {selectedAnswer === activeQ.correctAnswer ? (
                        <CheckCircle2 size={20} aria-hidden="true" />
                      ) : (
                        <XCircle size={20} aria-hidden="true" />
                      )}
                      <h4>
                        {selectedAnswer === activeQ.correctAnswer
                          ? t.faq.correctHeading
                          : t.faq.incorrectHeading}
                      </h4>
                    </div>
                    <p>{activeQ.explanation}</p>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={handleNextQuestion}
                    >
                      <span>
                        {currentQuestion < questions.length - 1
                          ? t.faq.nextQuestion
                          : t.faq.seeResults}
                      </span>
                      <ArrowRight size={17} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="quiz-result-shell">
              <div className="result-summary card">
                <div className="result-summary__badge">
                  <Award size={30} aria-hidden="true" />
                </div>
                <h3 className="result-summary__title font-display">
                  {t.faq.resultTitle}
                </h3>
                <div className="result-summary__score">
                  <span className="result-summary__num font-display">{score}</span>
                  <span className="result-summary__total">/ {questions.length}</span>
                </div>
                <p className="result-summary__percent">
                  {t.faq.youScored} {percentage}%
                </p>
                <p className="result-summary__message">{getResultMessage()}</p>
                <button type="button" className="btn btn-primary" onClick={resetQuiz}>
                  <RotateCcw size={17} aria-hidden="true" />
                  <span>{t.faq.restartQuiz}</span>
                </button>
              </div>

              <div className="review-list">
                <h4 className="review-list__heading">{t.faq.reviewTitle}</h4>
                {answeredQuestions.map((entry) => {
                  const q = questions[entry.questionIndex];
                  return (
                    <article
                      key={q.question}
                      className={`review-item card ${
                        entry.isCorrect ? 'is-correct' : 'is-incorrect'
                      }`}
                    >
                      <div className="review-item__top">
                        <strong>
                          {entry.questionIndex + 1}. {q.question}
                        </strong>
                        {entry.isCorrect ? (
                          <CheckCircle2 size={18} aria-hidden="true" />
                        ) : (
                          <XCircle size={18} aria-hidden="true" />
                        )}
                      </div>
                      {!entry.isCorrect && (
                        <p className="review-item__wrong">
                          {t.faq.yourAnswer}: {q.options[entry.selected]}
                        </p>
                      )}
                      <p className="review-item__right">
                        {t.faq.correctAnswer}: {q.options[entry.correct]}
                      </p>
                      <p className="review-item__exp">{q.explanation}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
