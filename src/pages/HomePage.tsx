import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logoBright from '../images/logo-bright.png';

function upsertMetaTag(attributeName: 'name' | 'property', attributeValue: string, content: string) {
  let tag = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attributeName, attributeValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function Logo() {
  return (
    <div className="inline-block w-48 animate-white-glow aspect-square rounded-full overflow-hidden border-4 border-sky-600/75 select-none">
      <img
        src={logoBright}
        alt="Pinnacle of Thought Logo"
        className="relative z-0 block h-full w-full scale-[1.35] object-contain"
      />
    </div>
  );
}

const MINDFULNESS_EXERCISES = [
  {
    id: 'box-breathing',
    title: 'Box Breathing (4-4-4-4)',
    summary: 'Steady your breath and calm an overactive stress response in 60 seconds.',
    steps: [
      'Inhale gently through your nose for 4 seconds.',
      'Hold the breath softly for 4 seconds without straining.',
      'Exhale slowly through your mouth or nose for 4 seconds.',
      'Pause with empty lungs for 4 seconds before the next cycle.',
    ],
  },
  {
    id: 'grounding-54321',
    title: '5-4-3-2-1 Sensory Grounding',
    summary: 'Anchor your attention back into your physical surroundings when thoughts spiral.',
    steps: [
      'Notice 5 things you can see around you right now.',
      'Notice 4 physical things you can feel (feet on the floor, chair, fabric, air).',
      'Listen for 3 distinct sounds near or far.',
      'Notice 2 scents—or 2 things you appreciate in this moment.',
      'Take 1 slow, unhurried breath.',
    ],
  },
  {
    id: 'unclench-reset',
    title: 'Jaw, Shoulders & Hands Release',
    summary: 'Drop hidden physical tension you may be holding while reading or thinking.',
    steps: [
      'Let your tongue rest gently away from the roof of your mouth and unclench your jaw.',
      'Drop your shoulders away from your ears.',
      'Unclench your hands and let your fingers soften.',
      'Exhale fully and notice any small shift in comfort.',
    ],
  },
];

function QuickMindfulnessPanel() {
  const [selectedId, setSelectedId] = useState<string>('box-breathing');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(60);

  const activeExercise =
    MINDFULNESS_EXERCISES.find((item) => item.id === selectedId) ?? MINDFULNESS_EXERCISES[0];

  useEffect(() => {
    if (!isRunning) return;
    if (secondsLeft <= 0) {
      setIsRunning(false);
      setSecondsLeft(60);
      return;
    }
    const interval = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning, secondsLeft]);

  const handleSelectExercise = (id: string) => {
    setSelectedId(id);
    setIsRunning(false);
    setSecondsLeft(60);
  };

  const elapsed = 60 - secondsLeft;
  const breathCycle = ['Inhale (4s)', 'Hold (4s)', 'Exhale (4s)', 'Hold (4s)'];
  const currentBreathCue = breathCycle[Math.floor((elapsed % 16) / 4)];

  return (
    <div className="mx-auto max-w-3xl rounded-xl border border-white/80 bg-white/75 p-6 text-left backdrop-blur-sm">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-xl font-semibold text-green-800">Mindfulness &amp; Reset</h3>
          <p className="mt-1 text-sm text-slate-800">
            Take a quick pause before diving into quizzes or assessments.
          </p>
        </div>
        <Link
          to="/mindfulness"
          className="text-sm font-semibold text-blue-900 underline underline-offset-2 hover:text-green-800"
        >
          Full mindfulness &amp; coloring →
        </Link>
      </div>

      {/* Exercise Selector Tabs */}
      <div className="mt-4 flex flex-wrap gap-2">
        {MINDFULNESS_EXERCISES.map((exercise) => {
          const active = exercise.id === selectedId;
          return (
            <button
              key={exercise.id}
              type="button"
              onClick={() => handleSelectExercise(exercise.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'bg-green-800 text-white shadow-sm'
                  : 'border border-slate-300/80 bg-white/80 text-slate-800 hover:bg-white'
              }`}
            >
              {exercise.title}
            </button>
          );
        })}
      </div>

      {/* Active Exercise Steps & Optional 60s Timer */}
      <div className="mt-4 rounded-lg border border-slate-900/10 bg-white/70 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="font-semibold text-slate-900">{activeExercise.title}</h4>
            <p className="text-xs text-slate-700">{activeExercise.summary}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (isRunning) {
                setIsRunning(false);
                setSecondsLeft(60);
              } else {
                setIsRunning(true);
              }
            }}
            className="rounded-lg bg-blue-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-800"
          >
            {isRunning ? `Reset (${secondsLeft}s)` : 'Start 60s Timer'}
          </button>
        </div>

        {isRunning && (
          <div className="mt-3 rounded-md bg-sky-100/90 px-3 py-2 text-xs font-semibold text-blue-950">
            Rhythm cue: {currentBreathCue} — {secondsLeft}s remaining
          </div>
        )}

        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-slate-800">
          {activeExercise.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function HomePage() {
  useEffect(() => {
    const robotsTag = document.querySelector('meta[name="robots"]');
    if (robotsTag) {
      robotsTag.remove();
    }

    const pageTitle =
      'Pinnacle of Thought | Free Self-Reflection Quizzes, IQ & Career Cluster Assessment';
    const pageDescription =
      'Explore free, non-diagnostic mental health self-reflection quizzes, a randomized IQ and career-cluster assessment, mindfulness coloring pages, and crisis support resources.';
    const canonicalUrl = 'https://pinnacleofthought.org/';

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

  return (
    <section className="mx-auto w-full max-w-4xl space-y-8 px-4 py-2 text-center">
      <div className="mx-auto max-w-2xl space-y-4">
        <div className="flex justify-center">
          <Logo />
        </div>

        <h1 className="mb-8 text-2xl font-bold uppercase tracking-widest text-blue-900 drop-shadow-sm">
          Pinnacle of Thought
        </h1>

        <hr className="border-slate-900/15" />

        <h2 className="mt-8 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          Free Self-Reflection Tools &amp; Cognitive Exploration—Not a Diagnosis
        </h2>

        <p className="font-medium leading-relaxed text-slate-900">
          After years of navigating a mental health misdiagnosis, simple self-reflection tools and
          career direction helped clarify what was actually happening. Pinnacle of Thought brings
          free quizzes and cognitive assessments together so you can explore patterns at your own
          pace—with zero paywalls or subscriptions.
        </p>

        <p className="text-sm leading-relaxed text-slate-800">
          These tools offer perspective rather than clinical answers. Please consult a qualified
          healthcare professional for diagnosis or care, or reach out to crisis support if you are in
          immediate distress.
        </p>
      </div>

      {/* Primary Exploration Cards */}
      <div className="mx-auto grid max-w-3xl gap-5 text-left sm:grid-cols-2">
        <Link
          to="/quizzes"
          className="group rounded-xl border border-white/80 bg-white/75 p-6 backdrop-blur-sm transition hover:border-green-600/60 hover:bg-white/90"
        >
          <h3 className="text-xl font-semibold text-green-800 group-hover:text-blue-900">
            Conditions &amp; Quizzes
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-800">
            Explore condition guides and reflective quizzes to see which patterns resonate with you.
          </p>
          <span className="mt-4 inline-block text-sm font-semibold text-blue-900">
            Browse quizzes →
          </span>
        </Link>

        <Link
          to="/iq-test"
          className="group rounded-xl border border-white/80 bg-white/75 p-6 backdrop-blur-sm transition hover:border-green-600/60 hover:bg-white/90"
        >
          <h3 className="text-xl font-semibold text-green-800 group-hover:text-blue-900">
            IQ, Reasoning &amp; Personality Test
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-800">
            Explore your reasoning domains, work-style personality traits, cognitive strengths,
            best-fit fields, and career roles.
          </p>
          <span className="mt-4 inline-block text-sm font-semibold text-blue-900">
            Start assessment →
          </span>
        </Link>
      </div>

      {/* Quick Mindfulness Exercises */}
      <QuickMindfulnessPanel />

      {/* Get Help & Support Callout */}
      <div className="mx-auto flex max-w-3xl flex-col items-start justify-between gap-4 rounded-xl border border-emerald-700/20 bg-white/80 p-6 text-left backdrop-blur-sm sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-slate-900">
            Looking for Crisis Numbers or Local Support?
          </h3>
          <p className="text-sm text-slate-800">
            Access tap-to-call and text lines (including <strong className="font-semibold">988</strong>), international crisis directories, and location-based help search.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <a
            href="tel:988"
            className="rounded-lg bg-green-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-900"
          >
            Call 988
          </a>
          <Link
            to="/get-help"
            className="rounded-lg border border-blue-900/30 bg-white px-4 py-2 text-sm font-semibold text-blue-900 transition hover:bg-sky-50"
          >
            Get Help Page →
          </Link>
        </div>
      </div>
    </section>
  );
}