import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';

const SUPPORT_TOPICS = [
  { value: 'ADHD therapist', label: 'ADHD Therapist' },
  { value: 'mental health counselor', label: 'Mental Health Counselor' },
  { value: 'psychiatrist', label: 'Psychiatrist' },
  { value: 'support groups', label: 'Support Groups' },
  { value: 'behavioral therapy', label: 'Behavioral Therapy' },
];

const MYTHS_AND_FACTS = [
  {
    myth: 'ADHD is just an excuse for being disorganized or unfocused.',
    fact: 'It is a real neurodevelopmental condition backed by decades of research.',
  },
  {
    myth: 'Only children have ADHD.',
    fact: 'Many adults live with ADHD, whether diagnosed earlier or later in life.',
  },
  {
    myth: 'People with ADHD cannot focus.',
    fact: 'They can experience hyperfocus—intense concentration on things that capture their interest.',
  },
  {
    myth: 'Bad parenting causes ADHD.',
    fact: 'Parenting does not cause ADHD; it relates to brain development and genetics.',
  },
];

export default function AdhdPage() {
  const [topic, setTopic] = useState('');
  const [zip, setZip] = useState('');

  const handleSupportSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedTopic = topic.trim();
    const trimmedZip = zip.trim();
    if (!trimmedTopic || !trimmedZip) return;

    const query = encodeURIComponent(`${trimmedTopic} ${trimmedZip}`);
    window.open(`https://www.google.com/search?q=${query}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <article className="space-y-6">
      <section className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xs sm:p-8">
        <div className="flex flex-col items-center text-center">
          <img
            src="/images/illness-main.png"
            alt="Human head silhouette with sparks"
            className="animate-white-glow mb-5 h-28 w-28 rounded-full object-cover sm:h-32 sm:w-32"
          />
          <h1 className="text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">ADHD</h1>
          <p className="mt-2 max-w-2xl text-base font-medium text-slate-700 sm:text-lg">
            A neurodevelopmental condition affecting attention, impulse control, and activity levels.
          </p>
        </div>

        <div className="mt-6 space-y-4 leading-relaxed text-slate-800">
          <p>
            <strong>Attention-Deficit/Hyperactivity Disorder (ADHD)</strong> reflects differences in how
            the brain regulates attention, organization, time, impulses, and stimulation. Challenges
            with staying on task, following through, or managing busy routines stem from brain
            processing—not laziness or a lack of effort.
          </p>
          <p>
            In daily life, this can show up as a racing mind, shifting focus, or difficulty with
            repetitive tasks, deadlines, and long meetings, alongside moments of strong adaptability
            and energy in fast-moving or creative settings.
          </p>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xs">
          <h2 className="text-xl font-bold text-blue-950">Strengths</h2>
          <p className="mt-3 leading-relaxed text-slate-800">
            Many people with ADHD bring creativity, fast idea generation, fresh problem-solving
            angles, curiosity, and hyperfocus when working on topics that genuinely engage them.
          </p>
        </div>

        <div className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xs">
          <h2 className="text-xl font-bold text-blue-950">Coping &amp; Treatment</h2>
          <p className="mt-3 leading-relaxed text-slate-800">
            Support is individualized and often combines practical routines (timers, reminders,
            breaking tasks into smaller steps, movement, sleep) with therapy like CBT, behavioral
            coaching, or medication when appropriate.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xs sm:p-8">
        <h2 className="text-xl font-bold text-blue-950">Myths vs. Facts</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {MYTHS_AND_FACTS.map((item) => (
            <div
              key={item.myth}
              className="rounded-xl border border-sky-200/70 bg-sky-50/70 p-4 text-sm leading-relaxed text-slate-800"
            >
              <p className="font-semibold text-blue-950">Myth: {item.myth}</p>
              <p className="mt-1.5 text-slate-700">Fact: {item.fact}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xs sm:p-8">
        <h2 className="text-xl font-bold text-blue-950">Support &amp; Talking to a Professional</h2>
        <p className="mt-3 leading-relaxed text-slate-800">
          If attention, organization, or daily overwhelm are causing ongoing strain—or affecting
          work, school, or relationships—speaking with a qualified mental-health professional or
          joining a support group can offer clarity and practical guidance.
        </p>

        <form
          onSubmit={handleSupportSearch}
          className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            aria-label="Select a support topic"
            required
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          >
            <option value="">Select a topic</option>
            {SUPPORT_TOPICS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={zip}
            onChange={(e) => setZip(e.target.value)}
            placeholder="ZIP Code"
            aria-label="ZIP Code"
            required
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 sm:w-36 focus:border-blue-600 focus:outline-none"
          />

          <button
            type="submit"
            className="rounded-xl bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Search
          </button>
        </form>
      </section>

      <section className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xs sm:p-8">
        <h2 className="text-xl font-bold text-blue-950">Self-Reflection Quiz</h2>
        <p className="mt-3 leading-relaxed text-slate-800">
          This 20-question quiz helps you reflect on common ADHD-related patterns in everyday
          life. It is a reflection tool—not a medical diagnosis—and only a qualified healthcare
          professional can provide a diagnosis.
        </p>
        <div className="mt-5">
          <Link
            to="/adhd-test"
            className="inline-block rounded-xl bg-blue-950 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-blue-900"
          >
            Take the Quiz
          </Link>
        </div>
      </section>
    </article>
  );
}