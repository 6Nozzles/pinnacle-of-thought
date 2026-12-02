import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import DisorderQuiz from '../components/DisorderQuiz';
import { CONDITIONS } from '../data/conditions';

function upsertMetaTag(attributeName: 'name' | 'property', attributeValue: string, content: string) {
  let tag = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attributeName, attributeValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function ConditionDetailPage() {
  const { slug } = useParams();
  const condition = CONDITIONS.find((item) => item.slug === slug);

  useEffect(() => {
    const robotsTag = document.querySelector('meta[name="robots"]');

    if (!condition) {
      document.title = 'Condition Not Found | Pinnacle of Thought';
      upsertMetaTag(
        'name',
        'description',
        'The requested condition guide could not be found on Pinnacle of Thought.'
      );
      upsertMetaTag('name', 'robots', 'noindex, nofollow');
      return;
    }

    if (robotsTag) {
      robotsTag.remove();
    }

    const pageTitle = `${condition.name} — Signs, Coping & Quiz | Pinnacle of Thought`;
    const canonicalUrl = `https://pinnacleofthought.org/resources/${condition.slug}`;

    document.title = pageTitle;
    upsertMetaTag('name', 'description', condition.summary);
    upsertMetaTag('property', 'og:title', pageTitle);
    upsertMetaTag('property', 'og:description', condition.summary);
    upsertMetaTag('property', 'og:url', canonicalUrl);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
  }, [condition]);

  if (!condition) {
    return (
      <section className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xs sm:p-8">
        <h1 className="text-2xl font-bold text-blue-950">Condition Not Found</h1>
        <p className="mt-2 text-slate-700">We could not find a guide for that topic.</p>
        <Link
          to="/quizzes"
          className="mt-4 inline-block rounded-xl bg-blue-950 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to Resources &amp; Quizzes
        </Link>
      </section>
    );
  }

  const relatedConditions = CONDITIONS.filter((item) =>
    condition.relatedSlugs.includes(item.slug)
  );

  return (
    <article className="space-y-6">
      <section className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xs sm:p-8">
        <Link to="/quizzes" className="text-sm font-semibold text-blue-900 hover:underline">
          &larr; All Conditions
        </Link>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">
          {condition.name}
        </h1>
        <p className="mt-2 text-base font-medium text-slate-700">{condition.summary}</p>
        <p className="mt-4 leading-relaxed text-slate-800">{condition.overview}</p>
      </section>

      {condition.commonSigns.length > 0 && (
        <section className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xs sm:p-8">
          <h2 className="text-xl font-bold text-blue-950">Common Signs &amp; Daily Experiences</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-800">
            {condition.commonSigns.map((sign) => (
              <li key={sign} className="leading-relaxed">
                {sign}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xs">
          <h2 className="text-lg font-bold text-blue-950">Potential Strengths</h2>
          <p className="mt-2 leading-relaxed text-slate-800">{condition.strengths}</p>
        </section>

        <section className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xs">
          <h2 className="text-lg font-bold text-blue-950">Everyday Coping &amp; Support</h2>
          <p className="mt-2 leading-relaxed text-slate-800">{condition.coping}</p>
        </section>
      </div>

      {condition.mythsVsReality.length > 0 && (
        <section className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xs sm:p-8">
          <h2 className="text-xl font-bold text-blue-950">Myths vs. Reality</h2>
          <div className="mt-4 space-y-4">
            {condition.mythsVsReality.map((item) => (
              <div
                key={item.myth}
                className="rounded-xl border border-slate-200/80 bg-white/70 p-4"
              >
                <p className="text-sm font-semibold text-rose-900">Myth: {item.myth}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-800">
                  <span className="font-semibold text-blue-950">Reality:</span> {item.reality}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xs sm:p-8">
        <h2 className="text-2xl font-bold text-blue-950">{condition.quizTitle}</h2>
        <p className="mt-1 text-sm text-slate-700">{condition.quizIntro}</p>
        <div className="mt-5">
          <DisorderQuiz conditionSlug={condition.slug} quiz={condition.quiz} />
        </div>
      </section>

      <section className="rounded-2xl border border-sky-200 bg-sky-50/85 p-6 shadow-sm backdrop-blur-xs sm:p-8">
        <h2 className="text-xl font-bold text-blue-950">When to Reach Out for Support</h2>
        <p className="mt-2 leading-relaxed text-slate-800">{condition.whenToSeekHelp}</p>
        <p className="mt-3 text-xs text-slate-600">
          Educational information and quizzes on this page are for personal reflection only and do not
          replace professional evaluation or medical care.
        </p>
      </section>

      {relatedConditions.length > 0 && (
        <section className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xs sm:p-8">
          <h2 className="text-xl font-bold text-blue-950">Related Topics</h2>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {relatedConditions.map((related) => (
              <Link
                key={related.slug}
                to={`/resources/${related.slug}`}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-blue-950 transition hover:bg-sky-50"
              >
                {related.name}
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}