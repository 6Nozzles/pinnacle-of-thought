import { useEffect, useState } from 'react';
import { QUESTIONS } from '../data/assessmentData';
import type { AssessmentQuestion, AssessmentResult } from '../types/assessment';
import { scoreAssessment } from '../utils/scoreAssessment';
import { buildRandomizedQuestions } from '../utils/shuffleQuestions';
import { AssessmentResults } from '../components/AssessmentResults';

function upsertMetaTag(attributeName: 'name' | 'property', attributeValue: string, content: string) {
  let tag = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attributeName, attributeValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

const SECTION_HINTS: Record<string, string> = {
  IQ: 'Take your time—each question tests logic, patterns, numbers, or verbal reasoning.',
  Aptitude: 'Pick the option that sounds most like you—there are no right or wrong answers.',
  Personality: 'Go with your natural preference rather than what feels expected.',
};

export default function IqTestPage() {
  const [questions, setQuestions] = useState<AssessmentQuestion[]>(() =>
    buildRandomizedQuestions(QUESTIONS)
  );
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<AssessmentResult | null>(null);

  useEffect(() => {
    const robotsTag = document.querySelector('meta[name="robots"]');
    if (robotsTag) {
      robotsTag.remove();
    }

    const pageTitle = 'Free IQ, Reasoning, Aptitude & Personality Assessment | Pinnacle of Thought';
    const pageDescription =
      'Take a free randomized cognitive, aptitude, and personality assessment covering logic, pattern recognition, verbal reasoning, and career clusters on Pinnacle of Thought.';
    const canonicalUrl = 'https://pinnacleofthought.org/iq-test';

    document.title = pageTitle;
    upsertMetaTag('name', 'description', pageDescription);
    upsertMetaTag('property', 'og:title', pageTitle);
    upsertMetaTag('property', 'og:description', pageDescription);
    upsertMetaTag('property', 'og:url', canonicalUrl);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
  }, []);

  const totalQuestions = questions.length;
  const currentQuestion = questions[currentIndex];
  const selectedOption = answers[currentQuestion.id];

  const handleStart = () => {
    setHasStarted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (selectedOption === undefined) return;

    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setResult(scoreAssessment(answers, questions));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRestart = () => {
    setQuestions(buildRandomizedQuestions(QUESTIONS));
    setAnswers({});
    setCurrentIndex(0);
    setResult(null);
    setHasStarted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (result) {
    return (
      <section className="mx-auto w-full max-w-4xl space-y-6 px-4 py-4">
        <AssessmentResults result={result} onRestart={handleRestart} />
      </section>
    );
  }

  if (!hasStarted) {
    return (
      <section className="mx-auto w-full max-w-3xl space-y-6 px-4 py-4">
        <div className="space-y-2 text-center">
          <span className="inline-block rounded-full border border-sky-700/20 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-900">
            {totalQuestions} Questions • Untimed
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            IQ, Reasoning &amp; Personality Assessment
          </h1>
        </div>

        <div className="space-y-6 rounded-xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm sm:p-8">
          <div className="space-y-4 text-sm leading-relaxed text-slate-800 sm:text-base">
            <p>
              This assessment brings together three distinct lenses—<strong>cognitive reasoning</strong>,{' '}
              <strong>career aptitude</strong>, and <strong>personality preferences</strong>—into a
              single randomized session. You will work through logic, pattern, number, and verbal
              problems alongside self-reflection prompts designed to highlight how you naturally
              think, solve problems, and collaborate.
            </p>
            <p>
              There is no timer, and your answers stay completely private in your browser. Take
              your time on the reasoning questions, go with your honest instincts on the aptitude
              and personality items, and review your combined profile and career cluster matches as
              soon as you finish.
            </p>
          </div>

          <div className="grid gap-3 border-t border-slate-200/80 pt-5 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200/80 bg-white/70 p-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-900">
                1. Cognitive IQ
              </p>
              <p className="mt-1 text-xs text-slate-700">
                Logic, sequences, patterns, and verbal reasoning.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200/80 bg-white/70 p-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-900">
                2. Career Aptitude
              </p>
              <p className="mt-1 text-xs text-slate-700">
                Work styles, problem-solving strengths, and cluster fit.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200/80 bg-white/70 p-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-900">
                3. Personality
              </p>
              <p className="mt-1 text-xs text-slate-700">
                Natural preferences for focus, structure, and teamwork.
              </p>
            </div>
          </div>

          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={handleStart}
              className="rounded-lg bg-blue-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 sm:text-base"
            >
              Start Assessment
            </button>
          </div>
        </div>
      </section>
    );
  }

  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  return (
    <section className="mx-auto w-full max-w-3xl space-y-6 px-4 py-4">
      <div className="space-y-2 text-center">
        <span className="inline-block rounded-full border border-sky-700/20 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-900">
          {currentQuestion.section} Section
        </span>
        <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          IQ, Reasoning &amp; Personality Assessment
        </h1>
        <p className="text-sm text-slate-800">
          Question {currentIndex + 1} of {totalQuestions} ({progressPercent}%)
        </p>
        <p className="text-xs text-slate-700">{SECTION_HINTS[currentQuestion.section]}</p>
      </div>

      <div
        className="h-2.5 w-full overflow-hidden rounded-full border border-white/80 bg-white/70"
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full bg-blue-800 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="space-y-6 rounded-xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm">
        <h2 className="text-lg font-semibold leading-snug text-slate-950 sm:text-xl">
          {currentQuestion.text}
        </h2>

        <div className="grid gap-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSelectOption(idx)}
                className={`w-full rounded-lg border px-4 py-3 text-left text-sm font-medium transition sm:text-base ${
                  isSelected
                    ? 'border-blue-800 bg-blue-900 text-white shadow-sm'
                    : 'border-slate-300/90 bg-white/90 text-slate-900 hover:border-sky-600 hover:bg-sky-50/80'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="rounded-lg border border-slate-300 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={selectedOption === undefined}
            className="rounded-lg bg-blue-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {currentIndex + 1 === totalQuestions ? 'See Results' : 'Next'}
          </button>
        </div>
      </div>
    </section>
  );
}