import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section className="space-y-8">
      <div className="max-w-2xl space-y-4">
        <p className="text-xs uppercase tracking-widest text-zinc-400">
          Pinnacle of Thought
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          A Clearer Picture, Not a Diagnosis
        </h1>
        <p className="text-zinc-300 leading-relaxed">
          After years of struggling with mental illness and navigating a misdiagnosis, the
          creator of this site found that simple self-reflection quizzes helped clarify what was
          truly happening. Pinnacle of Thought brings those quizzes together with an IQ test to
          help you explore patterns and gain perspective—not to diagnose you. Always consult a
          qualified healthcare or mental health professional for clinical care.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 max-w-3xl">
        <Link
          to="/quizzes"
          className="group rounded-xl border border-zinc-800 bg-zinc-800/50 p-6 transition hover:border-zinc-500 hover:bg-zinc-800"
        >
          <h2 className="text-xl font-semibold text-white group-hover:text-zinc-100">
            Disorder Quizzes
          </h2>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            Explore self-reflection quizzes across different conditions to see which patterns
            resonate with you.
          </p>
          <span className="mt-4 inline-block text-sm font-medium text-zinc-200">
            Browse quizzes →
          </span>
        </Link>

        <Link
          to="/iq-test"
          className="group rounded-xl border border-zinc-800 bg-zinc-800/50 p-6 transition hover:border-zinc-500 hover:bg-zinc-800"
        >
          <h2 className="text-xl font-semibold text-white group-hover:text-zinc-100">
            IQ Test
          </h2>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            Take the reasoning and problem-solving assessment to test different cognitive skills.
          </p>
          <span className="mt-4 inline-block text-sm font-medium text-zinc-200">
            Start IQ test →
          </span>
        </Link>
      </div>
    </section>
  );
}