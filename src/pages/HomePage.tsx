import { Link } from 'react-router-dom';
import logoBright from '../images/logo-bright.png';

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

export default function HomePage() {
  return (
    <section className="mx-auto w-full max-w-4xl space-y-8 px-4 py-6 text-center">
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
    </section>
  );
}