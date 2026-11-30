import type { AssessmentResult } from "../types/assessment";

interface Props {
  result: AssessmentResult;
  onRestart: () => void;
}

export function AssessmentResults({ result, onRestart }: Props) {
  return (
    <section className="space-y-6 rounded-xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm sm:p-8">
      <div className="space-y-2 border-b border-slate-900/10 pb-5">
        <span className="inline-block rounded-full border border-sky-700/20 bg-sky-50/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-900">
          Assessment Results
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          Your Assessment Profile
        </h2>
        <p className="font-medium leading-relaxed text-slate-800">{result.tailoredSummary}</p>
      </div>

      <div className="rounded-lg border border-slate-200/90 bg-white/90 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-slate-950">Reasoning Score &amp; Strengths</h3>
          <span className="rounded-md bg-blue-900 px-3 py-1 text-sm font-semibold text-white">
            Score: {result.iqScore} / {result.maxIqScore}
          </span>
        </div>

        <h4 className="text-base font-semibold text-green-800">
          Top Domain: {result.topDomain.label}
        </h4>

        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-800">
          {result.topDomain.strengths.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="grid gap-3 pt-1 text-sm text-slate-800 sm:grid-cols-2">
          <div className="rounded-md bg-slate-50/90 p-3 border border-slate-200/70">
            <span className="block font-semibold text-blue-950">Strong Fields</span>
            <span className="mt-1 block">{result.topDomain.bestFields.join(" • ")}</span>
          </div>
          <div className="rounded-md bg-slate-50/90 p-3 border border-slate-200/70">
            <span className="block font-semibold text-blue-950">Roles to Explore</span>
            <span className="mt-1 block">{result.topDomain.sampleRoles.join(" • ")}</span>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200/90 bg-white/90 p-5 space-y-3">
        <h3 className="text-lg font-bold text-slate-950">Personality &amp; Work Style</h3>
        <ul className="grid gap-3 sm:grid-cols-2">
          {result.personalityProfile.map((trait) => (
            <li
              key={trait.axis}
              className="rounded-md border border-slate-200/70 bg-slate-50/90 p-3.5 text-sm text-slate-800"
            >
              <div className="font-semibold text-blue-950">{trait.axis}</div>
              <div className="text-sm font-medium text-green-800">{trait.label}</div>
              <p className="mt-1 leading-relaxed text-slate-700">{trait.description}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-lg border border-slate-200/90 bg-white/90 p-5 space-y-4">
        <h3 className="text-lg font-bold text-slate-950">Top Career Clusters &amp; Jobs</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {result.topClusters.map((cluster, index) => (
            <div
              key={cluster.id}
              className="rounded-lg border border-sky-200/80 bg-sky-50/50 p-4 space-y-1.5"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-blue-800">
                #{index + 1} Match • Score: {cluster.score}
              </div>
              <h4 className="text-base font-bold text-slate-950">{cluster.name}</h4>
              <p className="text-sm leading-relaxed text-slate-800">
                <span className="font-semibold text-slate-900">Sample roles:</span>{" "}
                {cluster.careers.join(", ")}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-slate-200/90 bg-white/90 p-5 space-y-3">
        <h3 className="text-lg font-bold text-slate-950">All 10 Clusters</h3>
        <ul className="grid gap-2 sm:grid-cols-2">
          {result.rankedClusters.map((c) => (
            <li
              key={c.id}
              className="flex items-center justify-between rounded-md border border-slate-200/70 bg-slate-50/80 px-3.5 py-2 text-sm text-slate-800"
            >
              <span className="font-medium text-slate-900">{c.name}</span>
              <span className="font-semibold text-blue-900">{c.score}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-end pt-1">
        <button
          type="button"
          onClick={onRestart}
          className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
        >
          Take Assessment Again
        </button>
      </div>
    </section>
  );
}