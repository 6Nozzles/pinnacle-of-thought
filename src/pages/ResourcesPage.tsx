import { Link } from 'react-router-dom';
import { CONDITIONS } from '../data/conditions';

export default function ResourcesPage() {
  return (
    <article className="space-y-6">
      <section className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xs sm:p-8">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">
            Mental Health Resources
          </h1>
          <p className="mt-2 max-w-2xl text-base font-medium text-slate-700 sm:text-lg">
            Free guides and self-reflection tools to help you explore your experiences.
          </p>
        </div>

        <div className="mt-6 space-y-3 leading-relaxed text-slate-800">
          <p>
            Explore clear, supportive overviews of common mental health conditions alongside
            non-diagnostic self-reflection quizzes designed to help you notice patterns and decide
            if talking with a professional or support group makes sense.
          </p>
          <p>
            <strong>100% free:</strong> no subscriptions, paywalls, or hidden fees.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xs sm:p-8">
        <h2 className="text-xl font-bold text-blue-950">Explore Conditions</h2>
        <p className="mt-1 text-sm text-slate-700">
          Select a topic to open its guide, coping ideas, local search, and quiz info.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CONDITIONS.map((item) => (
            <Link
              key={item.slug}
              to={`/resources/${item.slug}`}
              className="group rounded-xl border border-sky-200/80 bg-white/90 p-4 transition hover:-translate-y-0.5 hover:border-blue-400 hover:bg-sky-50/80"
            >
              <div className="font-bold text-blue-950 group-hover:text-blue-800">{item.name}</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}