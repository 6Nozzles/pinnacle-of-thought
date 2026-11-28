import { useEffect, useState } from 'react';
import type { DisorderQuestion, DisorderQuizConfig } from '../data/conditions';

const ANSWER_CHOICES = [
  { label: 'Strongly Agree', normal: 5, reverse: 1 },
  { label: 'Agree', normal: 4, reverse: 2 },
  { label: 'Neutral', normal: 3, reverse: 3 },
  { label: 'Disagree', normal: 2, reverse: 4 },
  { label: 'Strongly Disagree', normal: 1, reverse: 5 },
] as const;

function shuffleQuestions(items: DisorderQuestion[]): DisorderQuestion[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface DisorderQuizProps {
  conditionSlug: string;
  quiz: DisorderQuizConfig;
}

export default function DisorderQuiz({ conditionSlug, quiz }: DisorderQuizProps) {
  const [shuffled, setShuffled] = useState<DisorderQuestion[]>(() =>
    shuffleQuestions(quiz.questions)
  );
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showError, setShowError] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setShuffled(shuffleQuestions(quiz.questions));
    setCurrent(0);
    setAnswers({});
    setShowError(false);
    setFinished(false);
  }, [conditionSlug, quiz]);

  if (shuffled.length === 0) return null;

  const question = shuffled[current];
  const selectedScore = answers[current];
  const progressPercent = finished
    ? 100
    : Math.round((current / shuffled.length) * 100);

  const totalScore = Object.values(answers).reduce((sum, val) => sum + val, 0);

  const handleSelect = (score: number) => {
    setAnswers((prev) => ({ ...prev, [current]: score }));
    setShowError(false);
  };

  const handleNext = () => {
    if (selectedScore === undefined) {
      setShowError(true);
      return;
    }
    setShowError(false);

    if (current + 1 < shuffled.length) {
      setCurrent((prev) => prev + 1);
    } else {
      setFinished(true);
    }
  };

  const handleBack = () => {
    setShowError(false);
    setFinished(false);
    setCurrent((prev) => Math.max(0, prev - 1));
  };

  const handleRetake = () => {
    setShuffled(shuffleQuestions(quiz.questions));
    setCurrent(0);
    setAnswers({});
    setShowError(false);
    setFinished(false);
  };

  const resultBand =
    totalScore <= quiz.lowMax
      ? { tone: 'border-emerald-300 bg-emerald-50/90', message: quiz.lowMessage }
      : totalScore <= quiz.midMax
        ? { tone: 'border-amber-300 bg-amber-50/90', message: quiz.midMessage }
        : { tone: 'border-rose-300 bg-rose-50/90', message: quiz.highMessage };

  return (
    <div className="space-y-4">
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full bg-blue-950 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {!finished ? (
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Question {current + 1} of {shuffled.length}
          </p>
          <p className="text-base font-semibold text-blue-950">{question.text}</p>

          <div className="space-y-2">
            {ANSWER_CHOICES.map((choice) => {
              const score =
                question.type === 'normal' ? choice.normal : choice.reverse;
              const active = selectedScore === score;
              return (
                <button
                  key={choice.label}
                  type="button"
                  onClick={() => handleSelect(score)}
                  className={`w-full rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition ${
                    active
                      ? 'border-blue-950 bg-blue-950 text-white'
                      : 'border-slate-300 bg-white text-slate-800 hover:bg-sky-50'
                  }`}
                >
                  {choice.label}
                </button>
              );
            })}
          </div>

          {showError && (
            <p role="alert" className="text-sm font-medium text-red-700">
              Please select an answer before continuing.
            </p>
          )}

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={handleBack}
              className={`rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 ${
                current === 0 ? 'invisible' : ''
              }`}
            >
              Back
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="rounded-xl bg-blue-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-900"
            >
              {current + 1 === shuffled.length ? 'Finish' : 'Next'}
            </button>
          </div>
        </div>
      ) : (
        <div
          aria-live="polite"
          className={`rounded-xl border p-4 text-slate-800 ${resultBand.tone}`}
        >
          <p className="font-bold text-blue-950">Score: {totalScore}</p>
          <p className="mt-1 text-sm leading-relaxed">{resultBand.message}</p>
          <button
            type="button"
            onClick={handleRetake}
            className="mt-4 rounded-xl bg-blue-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-900"
          >
            Take Again (New Order)
          </button>
        </div>
      )}
    </div>
  );
}