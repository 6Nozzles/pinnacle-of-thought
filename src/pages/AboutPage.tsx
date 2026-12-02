import React, { useState, useEffect } from 'react';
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

interface BotChallenge {
  question: string;
  answer: number;
}

function generateChallenge(): BotChallenge {
  const a = Math.floor(Math.random() * 8) + 2;
  const b = Math.floor(Math.random() * 8) + 2;
  return {
    question: `What is ${a} + ${b}?`,
    answer: a + b,
  };
}

export default function AboutPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('New Condition / Quiz Idea');
  const [message, setMessage] = useState('');

  // Anti-bot layers: honeypot field, render timestamp, and randomized math challenge
  const [honeypot, setHoneypot] = useState('');
  const [formLoadedAt] = useState<number>(() => Date.now());
  const [challenge, setChallenge] = useState<BotChallenge>(() => generateChallenge());
  const [userAnswer, setUserAnswer] = useState('');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const robotsTag = document.querySelector('meta[name="robots"]');
    if (robotsTag) {
      robotsTag.remove();
    }

    const pageTitle = 'About Pinnacle of Thought | Story, Mission & Contact';
    const pageDescription =
      'Learn the story behind Pinnacle of Thought—hand-coded to make mental health self-reflection quizzes, cognitive assessments, and grounding tools 100% free.';
    const canonicalUrl = 'https://pinnacleofthought.org/about';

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

    setChallenge(generateChallenge());
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback('');

    // 1. Silent honeypot trap for automated bots
    if (honeypot.trim() !== '') {
      setStatus('success');
      setFeedback('Thank you for your message!');
      return;
    }

    // 2. Minimum human interaction time check (2.5 seconds)
    if (Date.now() - formLoadedAt < 2500) {
      setStatus('error');
      setFeedback('Please take a moment to complete the form before submitting.');
      return;
    }

    // 3. Human math verification
    if (parseInt(userAnswer.trim(), 10) !== challenge.answer) {
      setStatus('error');
      setFeedback('The verification answer did not match. Please try the new question below.');
      setChallenge(generateChallenge());
      setUserAnswer('');
      return;
    }

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
    if (!endpoint) {
      setStatus('error');
      setFeedback('The contact form is not connected yet. Please check back later.');
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim() || 'Not provided',
          category,
          message: message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setStatus('success');
      setFeedback('Thank you for reaching out! Your message has been sent.');
      setName('');
      setEmail('');
      setMessage('');
      setUserAnswer('');
      setChallenge(generateChallenge());
    } catch {
      setStatus('error');
      setFeedback('Something went wrong sending your message. Please try again in a moment.');
    }
  };

  return (
    <section className="mx-auto w-full max-w-4xl space-y-8 px-4 py-6">
      {/* Header */}
      <header className="mx-auto max-w-2xl space-y-4 text-center">
        <div className="mx-auto inline-block h-28 w-28 overflow-hidden rounded-full border-4 border-sky-600/75 shadow-sm select-none">
          <img
            src={logoBright}
            alt="Pinnacle of Thought Logo"
            className="h-full w-full scale-[1.35] object-contain"
          />
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          About Pinnacle of Thought
        </h1>
        <p className="text-base font-medium text-slate-800">
          Built by hand to make self-reflection, cognitive discovery, and calm mental health tools free for everyone.
        </p>
      </header>

      {/* Personal Story Card */}
      <article className="mx-auto max-w-3xl space-y-5 rounded-2xl border border-white/80 bg-white/80 p-6 text-slate-800 shadow-sm backdrop-blur-sm sm:p-8">
        <h2 className="text-2xl font-bold text-blue-950">Why I Created This Site</h2>

        <p className="leading-relaxed">
          For most of my life, I lived with a mental health misdiagnosis. Trying to make sense of
          patterns that never quite fit was exhausting, and getting clear answers was harder than it
          should have been. Everything started to shift when I began taking online self-reflection
          quizzes to narrow down what was actually going on, alongside an aptitude test that pointed
          me toward a completely new career path in web development.
        </p>

        <p className="leading-relaxed">
          That combination—understanding how my mind works and finding work that fits my natural
          strengths—opened up opportunities I never would have pictured a few years earlier. I
          created <strong>Pinnacle of Thought</strong> so anyone else searching for clarity can
          explore self-reflection quizzes, cognitive and career assessments, and mindfulness tools
          without running into paywalls, subscriptions, or accounts.
        </p>

        <hr className="border-slate-900/10" />

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-green-800">Hand-Coded, Not a Template</h3>
            <p className="text-sm leading-relaxed text-slate-700">
              As both an artist and a developer, I built this entire website by hand from scratch
              rather than using a drag-and-drop website builder or template platform. Every layout,
              quiz, and interactive tool is crafted directly in code under{' '}
              <a
                href="https://www.themindofmeints.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-900 underline underline-offset-2 hover:text-green-800"
              >
                Meints Art
              </a>
              .
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-bold text-green-800">Away From the Screen</h3>
            <p className="text-sm leading-relaxed text-slate-700">
              When I am not writing code or designing artwork, you can usually find me outside
              mountain biking local singletrack trails or hiking with my dog, <strong>Ember</strong>.
              Spending time outdoors keeps everything grounded—which is a big part of why this site
              is designed to feel calm and unhurried.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-sky-200/80 bg-sky-50/80 p-4 text-sm text-slate-800">
          <strong>A quick reminder:</strong> Nothing on this site is a medical diagnosis. Think of
          these tools as a starting point for better questions you can bring to a doctor, therapist,
          or trusted support person. If you need immediate help, visit the{' '}
          <Link to="/get-help" className="font-semibold text-emerald-800 underline">
            Get Help page
          </Link>
          .
        </div>
      </article>

      {/* Contact & Suggestions Section with Bot Protection */}
      <section
        id="contact"
        className="mx-auto max-w-3xl rounded-2xl border border-white/80 bg-white/85 p-6 shadow-sm backdrop-blur-sm sm:p-8"
      >
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-950">Send Ideas, Feedback, or Conditions</h2>
          <p className="text-sm leading-relaxed text-slate-700">
            Have an idea for a new feature, a mindfulness exercise, or another condition guide you
            would like added to the site? Drop a note below.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {/* Hidden Honeypot Field for Bots */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website-field">Website</label>
            <input
              type="text"
              id="website-field"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-800">
                Your Name <span className="font-normal text-slate-500">(or nickname)</span>
              </label>
              <input
                type="text"
                id="contact-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Alex"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-300"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-800">
                Email <span className="font-normal text-slate-500">(optional, if you want a reply)</span>
              </label>
              <input
                type="email"
                id="contact-email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-300"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-category" className="block text-sm font-semibold text-slate-800">
              What is this about?
            </label>
            <select
              id="contact-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-300"
            >
              <option value="New Condition / Quiz Idea">Suggest a New Condition or Quiz</option>
              <option value="New Feature / Site Idea">New Feature or Tool Idea</option>
              <option value="Bug / Issue Report">Report a Bug or Typo</option>
              <option value="General Note">General Feedback or Story</option>
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-800">
              Message
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your idea, condition suggestion, or feedback..."
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-300"
            />
          </div>

          {/* Human Bot-Check Box */}
          <div className="rounded-xl border border-sky-200 bg-sky-50/80 p-4">
            <label
              htmlFor="bot-check"
              className="block text-sm font-semibold text-slate-900"
            >
              Quick Human Check: <span className="text-blue-900">{challenge.question}</span>
            </label>
            <div className="mt-2 flex items-center gap-3">
              <input
                type="number"
                id="bot-check"
                required
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Answer"
                className="w-32 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-300"
              />
              <button
                type="button"
                onClick={() => {
                  setChallenge(generateChallenge());
                  setUserAnswer('');
                }}
                className="text-xs font-semibold text-sky-800 underline hover:text-blue-950"
              >
                New question
              </button>
            </div>
          </div>

          {feedback && (
            <div
              className={`rounded-xl px-4 py-3 text-sm font-medium ${
                status === 'success'
                  ? 'border border-emerald-300 bg-emerald-50 text-emerald-900'
                  : 'border border-rose-300 bg-rose-50 text-rose-900'
              }`}
            >
              {feedback}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full rounded-xl bg-green-800 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-green-900 disabled:opacity-60 sm:w-auto"
          >
            {status === 'submitting' ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </section>
    </section>
  );
}