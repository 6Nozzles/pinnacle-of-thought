import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-sky-200/80 bg-white/80 backdrop-blur-md text-slate-700">
      {/* Persistent Quick-Help Strip */}
      <div className="border-b border-emerald-200/70 bg-emerald-50/80">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-3 text-center sm:flex-row sm:px-8 sm:text-left">
          <p className="text-xs font-medium text-emerald-950 sm:text-sm">
            Need immediate support? Free, confidential help is available 24/7.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href="tel:988"
              className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
            >
              Call 988
            </a>
            <a
              href="sms:988"
              className="rounded-lg border border-emerald-600 bg-white px-3 py-1.5 text-xs font-bold text-emerald-800 transition hover:bg-emerald-50"
            >
              Text 988
            </a>
            <Link
              to="/get-help"
              className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-900"
            >
              More Crisis &amp; Local Help →
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand & Mission */}
          <div className="space-y-2.5">
            <h2 className="text-base font-bold tracking-tight text-slate-900">
              Pinnacle of Thought
            </h2>
            <p className="text-xs leading-relaxed text-slate-600">
              A calm space for self-reflection, mental health awareness, cognitive discovery, and mindfulness.
            </p>
          </div>

          {/* Explore Links */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Explore
            </h3>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li>
                <Link to="/" className="transition hover:text-sky-700">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/resources" className="transition hover:text-sky-700">
                  Mental Health Resources &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/iq-test" className="transition hover:text-sky-700">
                  IQ, Reasoning &amp; Personality Test
                </Link>
              </li>
              <li>
                <Link to="/mindfulness" className="transition hover:text-sky-700">
                  Mindfulnes Exercises
                </Link>
              </li>
            </ul>
          </div>

          {/* Crisis & External Support Links */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Support &amp; Helplines
            </h3>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li>
                <Link to="/get-help" className="font-semibold text-emerald-700 transition hover:text-emerald-900">
                  Get Help &amp; Local Search
                </Link>
              </li>
              <li>
                <a
                  href="https://988lifeline.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-sky-700"
                >
                  988 Suicide &amp; Crisis Lifeline ↗
                </a>
              </li>
              <li>
                <a
                  href="https://findahelpline.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-sky-700"
                >
                  International Helplines Directory ↗
                </a>
              </li>
              <li>
                <a
                  href="tel:911"
                  className="font-medium text-rose-700 transition hover:text-rose-900"
                >
                  Emergency Services: Call 911
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Educational Disclaimer */}
        <div className="mt-8 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 text-xs leading-relaxed text-slate-500">
          <strong>Disclaimer:</strong> Content, quizzes, and assessments on Pinnacle of Thought are provided for educational and self-reflection purposes only and do not constitute medical advice, clinical diagnosis, or professional therapy. If you are experiencing a medical or mental health emergency, call your local emergency number or 988 immediately.
        </div>

        {/* Bottom Copyright & Builder Credit */}
        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-slate-200/70 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Pinnacle of Thought. All rights reserved.</p>
          <p>
            Designed and built by{' '}
            <a
              href="https://www.themindofmeints.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-slate-700 underline decoration-sky-400 underline-offset-2 transition hover:text-sky-700"
            >
              Meints Art
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}