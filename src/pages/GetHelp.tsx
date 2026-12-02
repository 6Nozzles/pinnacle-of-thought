import React, { useState, useEffect } from 'react';

function upsertMetaTag(attributeName: 'name' | 'property', attributeValue: string, content: string) {
  let tag = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attributeName, attributeValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

interface CountryCrisisInfo {
  code: string;
  name: string;
  emergencyNumber: string;
  emergencyLabel: string;
  crisisName: string;
  crisisPhone?: string;
  crisisSms?: string;
  crisisSmsBody?: string;
  crisisWebUrl: string;
  crisisWebLabel: string;
  description: string;
  postalPlaceholder: string;
}

const COUNTRY_DATA: Record<string, CountryCrisisInfo> = {
  US: {
    code: 'US',
    name: 'United States',
    emergencyNumber: '911',
    emergencyLabel: 'Call 911',
    crisisName: '988 Suicide & Crisis Lifeline',
    crisisPhone: '988',
    crisisSms: '988',
    crisisWebUrl: 'https://988lifeline.org',
    crisisWebLabel: '988lifeline.org',
    description:
      'Free, confidential, 24/7 support by phone, text, or chat. You do not need to be suicidal to reach out—anyone experiencing overwhelming feelings, panic, or emotional distress can connect.',
    postalPlaceholder: 'e.g., Sioux Falls, SD or 57106',
  },
  CA: {
    code: 'CA',
    name: 'Canada',
    emergencyNumber: '911',
    emergencyLabel: 'Call 911',
    crisisName: '988 Suicide Crisis Helpline',
    crisisPhone: '988',
    crisisSms: '988',
    crisisWebUrl: 'https://988.ca',
    crisisWebLabel: '988.ca',
    description:
      'Available 24/7 in English and French across Canada. Free, confidential support for anyone thinking about suicide or worried about someone they know.',
    postalPlaceholder: 'e.g., Toronto, ON or M5V 2T6',
  },
  UK: {
    code: 'UK',
    name: 'United Kingdom',
    emergencyNumber: '999',
    emergencyLabel: 'Call 999',
    crisisName: 'Samaritans & NHS Mental Health',
    crisisPhone: '116123',
    crisisWebUrl: 'https://www.samaritans.org',
    crisisWebLabel: 'samaritans.org (or dial 111 for NHS)',
    description:
      'Call Samaritans free 24/7 at 116 123, or call NHS 111 (select option 2) for urgent mental health support anywhere in the UK.',
    postalPlaceholder: 'e.g., London or SW1A 1AA',
  },
  AU: {
    code: 'AU',
    name: 'Australia',
    emergencyNumber: '000',
    emergencyLabel: 'Call 000',
    crisisName: 'Lifeline Australia',
    crisisPhone: '131114',
    crisisSms: '0477131114',
    crisisWebUrl: 'https://www.lifeline.org.au',
    crisisWebLabel: 'lifeline.org.au',
    description:
      '24/7 crisis support and suicide prevention services. Call 13 11 14 or text 0477 13 11 14 anytime.',
    postalPlaceholder: 'e.g., Sydney NSW or 2000',
  },
  INTL: {
    code: 'INTL',
    name: 'Other / International',
    emergencyNumber: '112',
    emergencyLabel: 'Call 112 (International Emergency)',
    crisisName: 'Find A Helpline (Global Directory)',
    crisisWebUrl: 'https://findahelpline.com',
    crisisWebLabel: 'findahelpline.com',
    description:
      'Connect with free, confidential local crisis lines in over 130 countries. In most GSM regions, 112 connects directly to local emergency services.',
    postalPlaceholder: 'e.g., Berlin, Germany or Dublin',
  },
};

const SUPPORT_TOPICS = [
  { value: 'ADHD support', label: 'ADHD' },
  { value: 'Agoraphobia help', label: 'Agoraphobia' },
  { value: 'Alcoholism treatment', label: 'Alcoholism' },
  { value: 'Anorexia treatment', label: 'Anorexia' },
  { value: 'Autism support', label: 'Autism' },
  { value: 'Bipolar disorder support', label: 'Bipolar Disorder' },
  { value: 'Borderline Personality Disorder therapy', label: 'Borderline Personality Disorder' },
  { value: 'Bulimia treatment', label: 'Bulimia' },
  { value: 'Depression therapy', label: 'Depression' },
  { value: 'Generalized Anxiety Disorder help', label: 'Generalized Anxiety Disorder' },
  { value: 'Narcissistic Personality Disorder therapy', label: 'Narcissistic Personality Disorder' },
  { value: 'OCD therapy', label: 'Obsessive-Compulsive Disorder (OCD)' },
  { value: 'Personality Disorder therapy', label: 'Personality Disorder' },
  { value: 'PTSD counseling', label: 'Post-Traumatic Stress Disorder (PTSD)' },
  { value: 'Seasonal Affective Disorder help', label: 'Seasonal Affective Disorder' },
  { value: 'Schizoaffective Disorder support', label: 'Schizoaffective Disorder' },
  { value: 'Schizophrenia treatment', label: 'Schizophrenia' },
  { value: 'addiction treatment', label: 'Addiction / Substance Use' },
  { value: 'mental health therapist', label: 'General Mental Health' },
  { value: 'crisis counseling', label: 'Crisis Counseling' },
];

const SPECIALIZED_LINES = [
  {
    name: 'Crisis Text Line (US & Canada)',
    detail: '24/7 free text support with a trained crisis counselor.',
    call: undefined,
    sms: '741741',
    smsBody: 'HOME',
    actionLabel: 'Text HOME to 741741',
  },
  {
    name: 'The Trevor Project (LGBTQ+ Youth)',
    detail: '24/7 crisis intervention and suicide prevention for LGBTQ+ young people.',
    call: '18664887386',
    callLabel: 'Call 1-866-488-7386',
    sms: '678678',
    smsBody: 'START',
    actionLabel: 'Text START to 678-678',
  },
  {
    name: 'Veterans Crisis Line (US)',
    detail: 'Confidential support for Veterans, service members, and their families.',
    call: '988',
    callLabel: 'Dial 988 (then press 1)',
    sms: '838255',
    smsBody: '',
    actionLabel: 'Text 838255',
  },
  {
    name: 'SAMHSA National Helpline (US)',
    detail: 'Free, confidential treatment referral and information for substance use & mental health.',
    call: '18006624357',
    callLabel: 'Call 1-800-662-4357',
    sms: undefined,
    actionLabel: '',
  },
];

const BoxBreathingWidget: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60);

  useEffect(() => {
    if (!isActive) return;
    if (secondsLeft <= 0) {
      setIsActive(false);
      setSecondsLeft(60);
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isActive, secondsLeft]);

  const elapsed = 60 - secondsLeft;
  const phaseIndex = Math.floor((elapsed % 16) / 4);
  const phaseStep = (elapsed % 4) + 1;

  const phases = [
    { label: 'Breathe In Slowly', scale: 'scale-110 bg-sky-200/80 border-sky-400' },
    { label: 'Hold Gently', scale: 'scale-110 bg-indigo-100/80 border-indigo-400' },
    { label: 'Breathe Out Slowly', scale: 'scale-95 bg-teal-100/80 border-teal-400' },
    { label: 'Hold & Rest', scale: 'scale-95 bg-sky-100/80 border-sky-300' },
  ];

  const currentPhase = isActive
    ? phases[phaseIndex]
    : { label: 'Ready when you are', scale: 'scale-100 bg-sky-50 border-sky-200' };

  return (
    <div className="rounded-2xl border border-sky-200/80 bg-white/85 p-6 shadow-sm backdrop-blur-sm">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">
            60-Second Grounding Reset
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            If your heart is racing, follow the 4-4-4-4 box breathing rhythm before making a call or search.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (isActive) {
              setIsActive(false);
              setSecondsLeft(60);
            } else {
              setIsActive(true);
            }
          }}
          className="shrink-0 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-400"
        >
          {isActive ? 'Stop Timer' : 'Start 1-Minute Calm'}
        </button>
      </div>

      <div className="mt-6 flex flex-col items-center justify-center py-4">
        <div
          className={`flex h-36 w-36 flex-col items-center justify-center rounded-full border-4 transition-all duration-1000 ${currentPhase.scale}`}
        >
          <span className="text-center text-sm font-semibold text-slate-800 px-3">
            {currentPhase.label}
          </span>
          {isActive && (
            <span className="mt-1 text-xl font-bold text-sky-700">{phaseStep}s</span>
          )}
        </div>
        {isActive && (
          <p className="mt-3 text-xs font-medium text-slate-500">
            {secondsLeft} seconds remaining
          </p>
        )}
      </div>
    </div>
  );
};

export const GetHelp: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<string>('US');
  const [topic, setTopic] = useState<string>('');
  const [locationInput, setLocationInput] = useState<string>('');
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [locationError, setLocationError] = useState<string>('');
  const [showSpecialized, setShowSpecialized] = useState<boolean>(false);

  // Page SEO metadata
  useEffect(() => {
    const robotsTag = document.querySelector('meta[name="robots"]');
    if (robotsTag) {
      robotsTag.remove();
    }

    const pageTitle = 'Immediate Crisis & Mental Health Support (988 & Local Help) | Pinnacle of Thought';
    const pageDescription =
      'Free, confidential 24/7 crisis lines including 988, international emergency numbers, specialized support directories, and local mental health provider search on Pinnacle of Thought.';
    const canonicalUrl = 'https://pinnacleofthought.org/get-help';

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

  // Subtle non-invasive country default based on browser locale
  useEffect(() => {
    const lang = navigator.language || '';
    if (lang.includes('GB')) setSelectedCountry('UK');
    else if (lang.includes('CA')) setSelectedCountry('CA');
    else if (lang.includes('AU')) setSelectedCountry('AU');
  }, []);

  const country = COUNTRY_DATA[selectedCountry] || COUNTRY_DATA.US;

  const handleQuickExit = () => {
    window.location.replace('https://www.google.com');
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      return;
    }
    setIsLocating(true);
    setLocationError('');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();
          const addr = data.address || {};
          const city = addr.city || addr.town || addr.village || addr.county || '';
          const state = addr.state || '';
          const countryName = addr.country || '';
          const formatted = [city, state, countryName].filter(Boolean).join(', ');
          setLocationInput(formatted || `${latitude.toFixed(3)}, ${longitude.toFixed(3)}`);
        } catch {
          setLocationError('Could not resolve city name. You can type your city or postal code manually.');
        } finally {
          setIsLocating(false);
        }
      },
      () => {
        setIsLocating(false);
        setLocationError('Location permission denied. Type your city, postal code, or leave blank for "near me".');
      },
      { timeout: 8000 }
    );
  };

  const buildSearchQuery = () => {
    const baseTopic = topic || 'mental health support';
    const trimmedLoc = locationInput.trim();
    return trimmedLoc ? `${baseTopic} ${trimmedLoc}` : `${baseTopic} near me`;
  };

  const handleGoogleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = encodeURIComponent(buildSearchQuery());
    window.open(`https://www.google.com/search?q=${query}`, '_blank', 'noopener,noreferrer');
  };

  const handleMapsSearch = () => {
    const query = encodeURIComponent(buildSearchQuery());
    window.open(`https://www.google.com/maps/search/${query}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-sky-50 to-white text-slate-800">
      {/* Top Safety Bar with Quick Exit */}
      <div className="sticky top-0 z-30 border-b border-sky-200/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-2.5">
          <span className="text-xs font-medium text-slate-600">
            Need to leave this page quickly?
          </span>
          <button
            type="button"
            onClick={handleQuickExit}
            className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-500"
            title="Immediately redirects to Google"
          >
            Quick Exit ✕
          </button>
        </div>
      </div>

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
        {/* Hero Header */}
        <header className="text-center space-y-3">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Immediate Crisis &amp; Mental Health Support
          </h1>
          <p className="mx-auto max-w-2xl text-base text-slate-600 sm:text-lg">
            You do not have to carry everything alone. Tap any number below to connect directly on your phone, or search for support near you.
          </p>

          {/* Country Selector */}
          <div className="pt-2 flex flex-col items-center justify-center gap-2 sm:flex-row">
            <label htmlFor="country-select" className="text-sm font-medium text-slate-700">
              Showing crisis numbers for:
            </label>
            <select
              id="country-select"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="rounded-xl border border-sky-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-300"
            >
              {Object.values(COUNTRY_DATA).map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </header>

        {/* Immediate Danger Card */}
        <section className="rounded-2xl border-2 border-rose-200 bg-rose-50/90 p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <span className="inline-block rounded-full bg-rose-100 px-3 py-0.5 text-xs font-bold uppercase tracking-wide text-rose-800">
                Immediate Danger
              </span>
              <h2 className="text-xl font-bold text-slate-900">
                If you or someone else cannot stay safe right now
              </h2>
              <p className="text-sm text-slate-700">
                If there is an immediate medical emergency, overdose, or physical danger, contact local emergency services immediately.
              </p>
            </div>
            <a
              href={`tel:${country.emergencyNumber}`}
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-rose-600 px-6 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-400"
            >
              {country.emergencyLabel}
            </a>
          </div>
        </section>

        {/* Primary Crisis Line Card */}
        <section className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-bold text-slate-900">{country.crisisName}</h2>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                Free • Confidential • 24/7
              </span>
            </div>

            <p className="text-slate-600 leading-relaxed">{country.description}</p>

            {/* Tap-to-Call & Tap-to-Text Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              {country.crisisPhone && (
                <a
                  href={`tel:${country.crisisPhone}`}
                  className="inline-flex flex-1 min-w-[180px] items-center justify-center rounded-xl bg-emerald-600 px-6 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                >
                  Call {country.crisisPhone}
                </a>
              )}

              {country.crisisSms && (
                <a
                  href={
                    country.crisisSmsBody
                      ? `sms:${country.crisisSms}?&body=${encodeURIComponent(country.crisisSmsBody)}`
                      : `sms:${country.crisisSms}`
                  }
                  className="inline-flex flex-1 min-w-[180px] items-center justify-center rounded-xl border-2 border-emerald-600 bg-emerald-50 px-6 py-3.5 text-base font-bold text-emerald-800 transition hover:bg-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                >
                  Text {country.crisisSms}
                </a>
              )}

              <a
                href={country.crisisWebUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 min-w-[180px] items-center justify-center rounded-xl border border-slate-300 bg-slate-50 px-6 py-3.5 text-base font-semibold text-slate-800 transition hover:bg-slate-100"
              >
                Online Chat ({country.crisisWebLabel}) ↗
              </a>
            </div>
          </div>
        </section>

        {/* Specialized Support Lines (Expandable) */}
        <section className="rounded-2xl border border-sky-200 bg-white/90 p-6 shadow-sm">
          <button
            type="button"
            onClick={() => setShowSpecialized(!showSpecialized)}
            className="flex w-full items-center justify-between text-left"
          >
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Specialized Support Lines (LGBTQ+, Veterans, Substance Use, Text)
              </h2>
              <p className="text-sm text-slate-600">
                Tap to view dedicated tap-to-call and text lines for specific communities
              </p>
            </div>
            <span className="ml-4 rounded-lg bg-sky-100 px-3 py-1.5 text-sm font-semibold text-sky-800">
              {showSpecialized ? 'Hide ▲' : 'Show ▼'}
            </span>
          </button>

          {showSpecialized && (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {SPECIALIZED_LINES.map((line) => (
                <div
                  key={line.name}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div>
                    <h3 className="font-bold text-slate-900">{line.name}</h3>
                    <p className="mt-1 text-xs text-slate-600">{line.detail}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {line.call && (
                      <a
                        href={`tel:${line.call}`}
                        className="rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-sky-700"
                      >
                        {line.callLabel}
                      </a>
                    )}
                    {line.sms && (
                      <a
                        href={
                          line.smsBody
                            ? `sms:${line.sms}?&body=${encodeURIComponent(line.smsBody)}`
                            : `sms:${line.sms}`
                        }
                        className="rounded-lg border border-sky-600 bg-white px-3.5 py-2 text-xs font-bold text-sky-700 hover:bg-sky-50"
                      >
                        {line.actionLabel}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* International & Local Search Section */}
        <section className="rounded-2xl border border-sky-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-bold text-slate-900">Find Local Support Anywhere</h2>
          <p className="mt-1 text-sm text-slate-600">
            Select a topic and enter your city, postal code, or country—or use your current location—to find therapists, support groups, and clinics.
          </p>

          <form onSubmit={handleGoogleSearch} className="mt-6 space-y-5">
            <div>
              <label htmlFor="topic" className="block text-sm font-semibold text-slate-800">
                What kind of support are you looking for?
              </label>
              <select
                id="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                required
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-300"
              >
                <option value="">Select a topic...</option>
                {SUPPORT_TOPICS.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="location" className="block text-sm font-semibold text-slate-800">
                  City, Postal Code, or Country <span className="font-normal text-slate-500">(optional)</span>
                </label>
                <button
                  type="button"
                  onClick={handleUseCurrentLocation}
                  disabled={isLocating}
                  className="text-xs font-semibold text-sky-700 hover:text-sky-900 underline disabled:opacity-50"
                >
                  {isLocating ? 'Detecting location...' : '📍 Use my current location'}
                </button>
              </div>

              <input
                type="text"
                id="location"
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
                placeholder={country.postalPlaceholder}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-300"
              />
              {locationError && (
                <p className="mt-1.5 text-xs text-amber-700">{locationError}</p>
              )}
              <p className="mt-1.5 text-xs text-slate-500">
                Leave blank to automatically search &ldquo;near me&rdquo; using your browser&apos;s regional results.
              </p>
            </div>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <button
                type="submit"
                className="flex-1 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              >
                Search on Google ↗
              </button>
              <button
                type="button"
                onClick={handleMapsSearch}
                className="flex-1 rounded-xl border border-sky-600 bg-sky-50 px-6 py-3.5 text-sm font-bold text-sky-800 transition hover:bg-sky-100 focus:outline-none focus:ring-2 focus:ring-sky-400"
              >
                View Clinics on Google Maps ↗
              </button>
            </div>
          </form>
        </section>

        {/* Interactive Breathing Bridge */}
        <BoxBreathingWidget />

        {/* Reassurance Box: What Happens When You Reach Out */}
        <section className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900">
            What happens when you call or text a crisis line?
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600 list-disc pl-5">
            <li>
              <strong>You stay in control:</strong> You do not have to share your real name, address, or any personal details unless you want to.
            </li>
            <li>
              <strong>No judgment, no lectures:</strong> A trained crisis counselor will listen, help you slow down, and talk through what you are facing right now.
            </li>
            <li>
              <strong>It is completely free:</strong> Calls and texts to 988 and major national crisis lines are free and confidential.
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
};

export default GetHelp;