import { useEffect, useRef, useState } from 'react';

function upsertMetaTag(attributeName: 'name' | 'property', attributeValue: string, content: string) {
  let tag = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attributeName, attributeValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

type SheetId = 'mountains' | 'mandala' | 'forest' | 'waves' | 'prism' | 'desert';

interface ColoringSheet {
  id: SheetId;
  title: string;
  subtitle: string;
}

const SHEETS: ColoringSheet[] = [
  { id: 'mountains', title: 'Mountain Horizon', subtitle: 'Peaks, sky & calm valley' },
  { id: 'mandala', title: 'Calm Mandala', subtitle: 'Symmetrical petal focus' },
  { id: 'forest', title: 'Starlit Pines', subtitle: 'Quiet trees under the moon' },
  { id: 'waves', title: 'Ocean Waves', subtitle: 'Layered tides & coastal sun' },
  { id: 'prism', title: 'Geometric Prism', subtitle: 'Stained-glass crystal facets' },
  { id: 'desert', title: 'Desert Mesa', subtitle: 'Canyon cliffs & warm horizon' },
];

const PALETTE = [
  { name: 'Sky Mist', hex: '#bae6fd' },
  { name: 'Deep Lake', hex: '#0284c7' },
  { name: 'Sage Leaf', hex: '#86efac' },
  { name: 'Pine Forest', hex: '#15803d' },
  { name: 'Warm Sand', hex: '#fde68a' },
  { name: 'Sunset Amber', hex: '#f59e0b' },
  { name: 'Soft Coral', hex: '#fda4af' },
  { name: 'Lavender Dusk', hex: '#c4b5fd' },
  { name: 'Slate Stone', hex: '#94a3b8' },
  { name: 'Cloud White', hex: '#ffffff' },
];

type BreathMode = 'box' | 'exhale';

interface BreathPhase {
  label: string;
  seconds: number;
  scale: string;
}

const BREATH_PATTERNS: Record<BreathMode, { name: string; description: string; phases: BreathPhase[] }> = {
  box: {
    name: 'Box Breathing (4-4-4-4)',
    description: 'Steady rhythm to settle a busy mind.',
    phases: [
      { label: 'Breathe In', seconds: 4, scale: 'scale-110' },
      { label: 'Hold', seconds: 4, scale: 'scale-110' },
      { label: 'Breathe Out', seconds: 4, scale: 'scale-90' },
      { label: 'Hold', seconds: 4, scale: 'scale-90' },
    ],
  },
  exhale: {
    name: 'Extended Exhale (4-7-8)',
    description: 'Longer exhale helps downshift tension.',
    phases: [
      { label: 'Breathe In', seconds: 4, scale: 'scale-110' },
      { label: 'Hold Gently', seconds: 7, scale: 'scale-110' },
      { label: 'Slow Exhale', seconds: 8, scale: 'scale-90' },
    ],
  },
};

const GROUNDING_STEPS = [
  { count: 5, prompt: 'Things you can see around you right now' },
  { count: 4, prompt: 'Things you can physically feel (chair, floor, fabric)' },
  { count: 3, prompt: 'Sounds you can notice in the background' },
  { count: 2, prompt: 'Scents you can smell or recall' },
  { count: 1, prompt: 'Slow breath or steady thought to anchor on' },
];

export default function MindfulnessPage() {
  // Coloring state
  const [activeSheet, setActiveSheet] = useState<SheetId>('mountains');
  const [selectedColor, setSelectedColor] = useState<string>(PALETTE[0].hex);
  const [fills, setFills] = useState<Record<string, string>>({});
  const svgRef = useRef<SVGSVGElement | null>(null);

  // Breathing timer state
  const [breathMode, setBreathMode] = useState<BreathMode>('box');
  const [isBreathing, setIsBreathing] = useState<boolean>(false);
  const [phaseIndex, setPhaseIndex] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(BREATH_PATTERNS.box.phases[0].seconds);

  // Grounding & brain dump state
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [scratchpad, setScratchpad] = useState<string>('');

  const currentPattern = BREATH_PATTERNS[breathMode];
  const currentPhase = currentPattern.phases[phaseIndex] ?? currentPattern.phases[0];

  useEffect(() => {
    const robotsTag = document.querySelector('meta[name="robots"]');
    if (robotsTag) {
      robotsTag.remove();
    }

    const pageTitle = 'Mindfulness Coloring Pages & Grounding Tools | Pinnacle of Thought';
    const pageDescription =
      'Interactive SVG coloring sheets, box breathing and 4-7-8 timers, 5-4-3-2-1 sensory grounding, and a private scratchpad—100% free on Pinnacle of Thought.';
    const canonicalUrl = 'https://pinnacleofthought.org/mindfulness';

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

  useEffect(() => {
    if (!isBreathing) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        const nextIdx = (phaseIndex + 1) % currentPattern.phases.length;
        setPhaseIndex(nextIdx);
        return currentPattern.phases[nextIdx].seconds;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isBreathing, phaseIndex, currentPattern]);

  const handleModeChange = (mode: BreathMode) => {
    setBreathMode(mode);
    setIsBreathing(false);
    setPhaseIndex(0);
    setSecondsLeft(BREATH_PATTERNS[mode].phases[0].seconds);
  };

  const handleToggleBreathing = () => {
    if (!isBreathing) {
      setPhaseIndex(0);
      setSecondsLeft(currentPattern.phases[0].seconds);
    }
    setIsBreathing((prev) => !prev);
  };

  const paintRegion = (regionKey: string) => {
    const fullKey = `${activeSheet}:${regionKey}`;
    setFills((prev) => ({
      ...prev,
      [fullKey]: selectedColor,
    }));
  };

  const getFill = (regionKey: string) => fills[`${activeSheet}:${regionKey}`] ?? '#ffffff';

  const handleResetSheet = () => {
    setFills((prev) => {
      const next: Record<string, string> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (!k.startsWith(`${activeSheet}:`)) {
          next[k] = v;
        }
      }
      return next;
    });
  };

  const handleDownloadSvg = () => {
    if (!svgRef.current) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svgRef.current);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pinnacle-${activeSheet}-coloring.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const toggleGroundingStep = (count: number) => {
    setCheckedSteps((prev) => ({ ...prev, [count]: !prev[count] }));
  };

  return (
    <section className="mx-auto w-full max-w-4xl space-y-8 px-4 py-4">
      <div className="mx-auto max-w-2xl space-y-3 text-center">
        <span className="inline-block rounded-full border border-sky-700/20 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-900">
          Mindfulness &amp; Grounding
        </span>
        <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          Coloring Pages &amp; Everyday Coping Tools
        </h1>
        <p className="text-sm leading-relaxed text-slate-800 sm:text-base">
          Simple, no-pressure tools to slow down when your thoughts feel loud. Nothing here is
          saved or tracked—use what helps and leave the rest.
        </p>
      </div>

      {/* Interactive Coloring Canvas */}
      <div className="space-y-5 rounded-xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-950">Interactive Coloring Canvas</h2>
            <p className="text-sm text-slate-700">
              Pick a color below, then tap any section of the drawing to fill it in—or download a
              sheet to print.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleResetSheet}
              className="rounded-lg border border-slate-300 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-white"
            >
              Clear Sheet
            </button>
            <button
              type="button"
              onClick={handleDownloadSvg}
              className="rounded-lg bg-blue-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-800"
            >
              Download SVG
            </button>
          </div>
        </div>

        {/* Sheet selector */}
        <div className="grid gap-2.5 sm:grid-cols-3">
          {SHEETS.map((sheet) => {
            const isActive = activeSheet === sheet.id;
            return (
              <button
                key={sheet.id}
                type="button"
                onClick={() => setActiveSheet(sheet.id)}
                className={`rounded-lg border px-4 py-2.5 text-left transition ${
                  isActive
                    ? 'border-blue-800 bg-blue-900 text-white shadow-sm'
                    : 'border-slate-300/80 bg-white/85 text-slate-900 hover:border-sky-600'
                }`}
              >
                <div className="text-sm font-semibold">{sheet.title}</div>
                <div className={`text-xs ${isActive ? 'text-sky-100' : 'text-slate-600'}`}>
                  {sheet.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Color palette */}
        <div className="flex flex-wrap items-center gap-2.5 rounded-lg border border-slate-200/80 bg-white/90 p-3">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
            Palette:
          </span>
          {PALETTE.map((swatch) => {
            const isSelected = selectedColor === swatch.hex;
            return (
              <button
                key={swatch.hex}
                type="button"
                title={swatch.name}
                aria-label={swatch.name}
                aria-pressed={isSelected}
                onClick={() => setSelectedColor(swatch.hex)}
                className={`h-8 w-8 rounded-full border-2 transition ${
                  isSelected
                    ? 'scale-110 border-blue-950 ring-2 ring-blue-900/30'
                    : 'border-slate-400/70 hover:scale-105'
                }`}
                style={{ backgroundColor: swatch.hex }}
              />
            );
          })}
        </div>

        {/* SVG Canvas */}
        <div className="overflow-hidden rounded-xl border border-slate-300/90 bg-white p-3">
          {activeSheet === 'mountains' && (
            <svg
              ref={svgRef}
              viewBox="0 0 600 360"
              className="mx-auto h-auto max-h-96 w-full cursor-pointer select-none"
              role="img"
              aria-label="Mountain Horizon coloring sheet"
            >
              {/* Sky */}
              <rect
                x="0"
                y="0"
                width="600"
                height="240"
                fill={getFill('sky')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('sky')}
              />
              {/* Sun */}
              <circle
                cx="465"
                cy="75"
                r="38"
                fill={getFill('sun')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('sun')}
              />
              {/* Cloud Left */}
              <path
                d="M95 85 Q110 60 135 70 Q155 55 175 72 Q195 72 195 90 Q195 105 175 105 L100 105 Q82 105 85 90 Z"
                fill={getFill('cloud1')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('cloud1')}
              />
              {/* Back Left Mountain */}
              <polygon
                points="20,240 165,95 310,240"
                fill={getFill('mtn-left')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('mtn-left')}
              />
              {/* Left Snow Cap */}
              <polygon
                points="165,95 130,130 152,124 165,136 180,124 200,130"
                fill={getFill('cap-left')}
                stroke="#1e293b"
                strokeWidth="2"
                onClick={() => paintRegion('cap-left')}
              />
              {/* Back Right Mountain */}
              <polygon
                points="270,240 420,105 580,240"
                fill={getFill('mtn-right')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('mtn-right')}
              />
              {/* Right Snow Cap */}
              <polygon
                points="420,105 385,137 408,131 420,142 436,131 455,137"
                fill={getFill('cap-right')}
                stroke="#1e293b"
                strokeWidth="2"
                onClick={() => paintRegion('cap-right')}
              />
              {/* Center Peak */}
              <polygon
                points="155,240 295,115 435,240"
                fill={getFill('mtn-center')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('mtn-center')}
              />
              {/* Center Snow Cap */}
              <polygon
                points="295,115 262,145 282,139 295,151 310,139 328,145"
                fill={getFill('cap-center')}
                stroke="#1e293b"
                strokeWidth="2"
                onClick={() => paintRegion('cap-center')}
              />
              {/* Foreground Hills */}
              <path
                d="M0 240 Q150 205 300 240 L300 360 L0 360 Z"
                fill={getFill('hill-left')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('hill-left')}
              />
              <path
                d="M250 240 Q430 200 600 240 L600 360 L250 360 Z"
                fill={getFill('hill-right')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('hill-right')}
              />
              {/* Winding Trail / Stream */}
              <path
                d="M285 235 Q325 270 265 305 Q220 330 275 360 L345 360 Q290 330 335 305 Q385 270 315 235 Z"
                fill={getFill('stream')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('stream')}
              />
            </svg>
          )}

          {activeSheet === 'mandala' && (
            <svg
              ref={svgRef}
              viewBox="0 0 600 360"
              className="mx-auto h-auto max-h-96 w-full cursor-pointer select-none"
              role="img"
              aria-label="Calm Mandala coloring sheet"
            >
              <rect
                x="0"
                y="0"
                width="600"
                height="360"
                fill={getFill('bg')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('bg')}
              />
              {/* Outer Halo */}
              <circle
                cx="300"
                cy="180"
                r="155"
                fill={getFill('outer-ring')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('outer-ring')}
              />
              {/* 8 Outer Petals */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                <ellipse
                  key={`outer-${angle}`}
                  cx="300"
                  cy="75"
                  rx="24"
                  ry="48"
                  transform={`rotate(${angle} 300 180)`}
                  fill={getFill(`outer-petal-${angle}`)}
                  stroke="#1e293b"
                  strokeWidth="2.5"
                  onClick={() => paintRegion(`outer-petal-${angle}`)}
                />
              ))}
              {/* Middle Circle */}
              <circle
                cx="300"
                cy="180"
                r="92"
                fill={getFill('mid-ring')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('mid-ring')}
              />
              {/* 8 Inner Petals */}
              {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((angle) => (
                <ellipse
                  key={`inner-${angle}`}
                  cx="300"
                  cy="125"
                  rx="16"
                  ry="32"
                  transform={`rotate(${angle} 300 180)`}
                  fill={getFill(`inner-petal-${angle}`)}
                  stroke="#1e293b"
                  strokeWidth="2.5"
                  onClick={() => paintRegion(`inner-petal-${angle}`)}
                />
              ))}
              {/* Core Circle */}
              <circle
                cx="300"
                cy="180"
                r="34"
                fill={getFill('core')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('core')}
              />
            </svg>
          )}

          {activeSheet === 'forest' && (
            <svg
              ref={svgRef}
              viewBox="0 0 600 360"
              className="mx-auto h-auto max-h-96 w-full cursor-pointer select-none"
              role="img"
              aria-label="Starlit Pines coloring sheet"
            >
              {/* Night Sky */}
              <rect
                x="0"
                y="0"
                width="600"
                height="270"
                fill={getFill('night-sky')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('night-sky')}
              />
              {/* Moon */}
              <circle
                cx="110"
                cy="75"
                r="34"
                fill={getFill('moon')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('moon')}
              />
              {/* Stars */}
              {[
                { id: 'star-1', cx: 230, cy: 55 },
                { id: 'star-2', cx: 360, cy: 48 },
                { id: 'star-3', cx: 495, cy: 75 },
              ].map((star) => (
                <circle
                  key={star.id}
                  cx={star.cx}
                  cy={star.cy}
                  r="11"
                  fill={getFill(star.id)}
                  stroke="#1e293b"
                  strokeWidth="2"
                  onClick={() => paintRegion(star.id)}
                />
              ))}
              {/* Ground */}
              <rect
                x="0"
                y="270"
                width="600"
                height="90"
                fill={getFill('ground')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('ground')}
              />
              {/* Left Pine Tree */}
              <rect
                x="148"
                y="235"
                width="24"
                height="45"
                fill={getFill('trunk-1')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('trunk-1')}
              />
              <polygon
                points="160,105 95,240 225,240"
                fill={getFill('tree-1')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('tree-1')}
              />
              {/* Center Tall Pine Tree */}
              <rect
                x="288"
                y="235"
                width="24"
                height="50"
                fill={getFill('trunk-2')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('trunk-2')}
              />
              <polygon
                points="300,75 225,240 375,240"
                fill={getFill('tree-2')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('tree-2')}
              />
              {/* Right Pine Tree */}
              <rect
                x="428"
                y="235"
                width="24"
                height="45"
                fill={getFill('trunk-3')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('trunk-3')}
              />
              <polygon
                points="440,115 375,240 505,240"
                fill={getFill('tree-3')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('tree-3')}
              />
            </svg>
          )}
          {activeSheet === 'waves' && (
            <svg
              ref={svgRef}
              viewBox="0 0 600 360"
              className="mx-auto h-auto max-h-96 w-full cursor-pointer select-none"
              role="img"
              aria-label="Ocean Waves coloring sheet"
            >
              {/* Sky */}
              <rect
                x="0"
                y="0"
                width="600"
                height="200"
                fill={getFill('sky')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('sky')}
              />
              {/* Sun & Halo */}
              <circle
                cx="300"
                cy="145"
                r="62"
                fill={getFill('sun-halo')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('sun-halo')}
              />
              <circle
                cx="300"
                cy="145"
                r="40"
                fill={getFill('sun-core')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('sun-core')}
              />
              {/* Clouds */}
              <path
                d="M70 75 Q85 52 110 62 Q130 48 150 64 Q168 64 168 80 Q168 94 148 94 L75 94 Q58 94 60 80 Z"
                fill={getFill('cloud-left')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('cloud-left')}
              />
              <path
                d="M430 70 Q445 48 470 58 Q490 44 510 60 Q528 60 528 76 Q528 90 508 90 L435 90 Q418 90 420 76 Z"
                fill={getFill('cloud-right')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('cloud-right')}
              />
              {/* Distant Horizon Water */}
              <path
                d="M0 165 Q150 150 300 165 T600 165 L600 225 L0 225 Z"
                fill={getFill('wave-1')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('wave-1')}
              />
              {/* Mid Swell */}
              <path
                d="M0 205 Q100 180 200 205 T400 205 T600 205 L600 270 L0 270 Z"
                fill={getFill('wave-2')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('wave-2')}
              />
              {/* Cresting Wave */}
              <path
                d="M0 250 Q120 220 240 250 T480 250 Q540 262 600 248 L600 315 L0 315 Z"
                fill={getFill('wave-3')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('wave-3')}
              />
              {/* Foreground Shore Wash */}
              <path
                d="M0 298 Q150 275 300 298 T600 298 L600 360 L0 360 Z"
                fill={getFill('wave-4')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('wave-4')}
              />
            </svg>
          )}

          {activeSheet === 'prism' && (
            <svg
              ref={svgRef}
              viewBox="0 0 600 360"
              className="mx-auto h-auto max-h-96 w-full cursor-pointer select-none"
              role="img"
              aria-label="Geometric Prism coloring sheet"
            >
              {/* Outer Corner Facets */}
              <polygon
                points="0,0 300,0 150,90"
                fill={getFill('top-left')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('top-left')}
              />
              <polygon
                points="300,0 600,0 450,90"
                fill={getFill('top-right')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('top-right')}
              />
              <polygon
                points="0,0 150,90 0,180"
                fill={getFill('upper-left-edge')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('upper-left-edge')}
              />
              <polygon
                points="600,0 600,180 450,90"
                fill={getFill('upper-right-edge')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('upper-right-edge')}
              />
              <polygon
                points="0,180 150,270 0,360"
                fill={getFill('lower-left-edge')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('lower-left-edge')}
              />
              <polygon
                points="600,180 600,360 450,270"
                fill={getFill('lower-right-edge')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('lower-right-edge')}
              />
              <polygon
                points="0,360 150,270 300,360"
                fill={getFill('bottom-left')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('bottom-left')}
              />
              <polygon
                points="300,360 450,270 600,360"
                fill={getFill('bottom-right')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('bottom-right')}
              />

              {/* Mid Ring Triangles */}
              <polygon
                points="300,0 150,90 300,90"
                fill={getFill('mid-top-l')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('mid-top-l')}
              />
              <polygon
                points="300,0 450,90 300,90"
                fill={getFill('mid-top-r')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('mid-top-r')}
              />
              <polygon
                points="150,90 0,180 150,180"
                fill={getFill('mid-left-u')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('mid-left-u')}
              />
              <polygon
                points="0,180 150,270 150,180"
                fill={getFill('mid-left-d')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('mid-left-d')}
              />
              <polygon
                points="450,90 600,180 450,180"
                fill={getFill('mid-right-u')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('mid-right-u')}
              />
              <polygon
                points="600,180 450,270 450,180"
                fill={getFill('mid-right-d')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('mid-right-d')}
              />
              <polygon
                points="150,270 300,360 300,270"
                fill={getFill('mid-bot-l')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('mid-bot-l')}
              />
              <polygon
                points="450,270 300,360 300,270"
                fill={getFill('mid-bot-r')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('mid-bot-r')}
              />

              {/* Inner Star / Diamond Facets */}
              <polygon
                points="150,90 300,90 225,180"
                fill={getFill('star-tl')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('star-tl')}
              />
              <polygon
                points="300,90 450,90 375,180"
                fill={getFill('star-tr')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('star-tr')}
              />
              <polygon
                points="150,90 225,180 150,180"
                fill={getFill('star-lu')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('star-lu')}
              />
              <polygon
                points="150,180 225,180 150,270"
                fill={getFill('star-ld')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('star-ld')}
              />
              <polygon
                points="450,90 375,180 450,180"
                fill={getFill('star-ru')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('star-ru')}
              />
              <polygon
                points="450,180 375,180 450,270"
                fill={getFill('star-rd')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('star-rd')}
              />
              <polygon
                points="150,270 225,180 300,270"
                fill={getFill('star-bl')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('star-bl')}
              />
              <polygon
                points="450,270 375,180 300,270"
                fill={getFill('star-br')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('star-br')}
              />

              {/* Center Diamond */}
              <polygon
                points="300,90 225,180 300,180"
                fill={getFill('core-tl')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('core-tl')}
              />
              <polygon
                points="300,90 375,180 300,180"
                fill={getFill('core-tr')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('core-tr')}
              />
              <polygon
                points="225,180 300,270 300,180"
                fill={getFill('core-bl')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('core-bl')}
              />
              <polygon
                points="375,180 300,270 300,180"
                fill={getFill('core-br')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('core-br')}
              />
            </svg>
          )}

          {activeSheet === 'desert' && (
            <svg
              ref={svgRef}
              viewBox="0 0 600 360"
              className="mx-auto h-auto max-h-96 w-full cursor-pointer select-none"
              role="img"
              aria-label="Desert Mesa coloring sheet"
            >
              {/* Sky */}
              <rect
                x="0"
                y="0"
                width="600"
                height="245"
                fill={getFill('sky')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('sky')}
              />
              {/* Desert Sun */}
              <circle
                cx="300"
                cy="115"
                r="46"
                fill={getFill('sun')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('sun')}
              />
              {/* Left Mesa */}
              <polygon
                points="25,245 75,140 195,140 235,245"
                fill={getFill('mesa-left')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('mesa-left')}
              />
              {/* Left Mesa Cap */}
              <polygon
                points="75,140 195,140 205,162 65,162"
                fill={getFill('mesa-left-cap')}
                stroke="#1e293b"
                strokeWidth="2"
                onClick={() => paintRegion('mesa-left-cap')}
              />
              {/* Right Mesa */}
              <polygon
                points="365,245 415,125 535,125 585,245"
                fill={getFill('mesa-right')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('mesa-right')}
              />
              {/* Right Mesa Cap */}
              <polygon
                points="415,125 535,125 545,148 405,148"
                fill={getFill('mesa-right-cap')}
                stroke="#1e293b"
                strokeWidth="2"
                onClick={() => paintRegion('mesa-right-cap')}
              />
              {/* Distant Dune */}
              <path
                d="M0 245 Q180 215 360 245 T600 235 L600 360 L0 360 Z"
                fill={getFill('dune-back')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('dune-back')}
              />
              {/* Foreground Sand */}
              <path
                d="M0 280 Q240 250 420 280 T600 275 L600 360 L0 360 Z"
                fill={getFill('dune-front')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('dune-front')}
              />
              {/* Left Saguaro Cactus */}
              <path
                d="M125 320 L125 210 Q125 198 135 198 Q145 198 145 210 L145 245 L160 245 Q168 245 168 235 L168 220 Q168 212 175 212 Q182 212 182 220 L182 245 Q182 260 165 260 L145 260 L145 320 Z"
                fill={getFill('cactus-left')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('cactus-left')}
              />
              {/* Right Saguaro Cactus */}
              <path
                d="M465 325 L465 225 Q465 215 474 215 Q483 215 483 225 L483 265 L496 265 Q503 265 503 255 L503 242 Q503 235 509 235 Q515 235 515 242 L515 265 Q515 278 500 278 L483 278 L483 325 Z"
                fill={getFill('cactus-right')}
                stroke="#1e293b"
                strokeWidth="2.5"
                onClick={() => paintRegion('cactus-right')}
              />
            </svg>
          )}
        </div>
      </div>

      {/* Two-Column Coping Tools: Breathing Guide + 5-4-3-2-1 Grounding */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Paced Breathing */}
        <div className="flex flex-col justify-between space-y-5 rounded-xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-slate-950">Paced Breathing Guide</h2>
            <p className="text-sm text-slate-700">{currentPattern.description}</p>

            <div className="flex flex-wrap gap-2 pt-1">
              {(Object.keys(BREATH_PATTERNS) as BreathMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => handleModeChange(mode)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    breathMode === mode
                      ? 'border-blue-800 bg-blue-900 text-white'
                      : 'border-slate-300 bg-white/90 text-slate-800 hover:border-sky-600'
                  }`}
                >
                  {BREATH_PATTERNS[mode].name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center py-4">
            <div
              className={`flex h-36 w-36 flex-col items-center justify-center rounded-full border-4 border-sky-600/70 bg-sky-100/80 text-center shadow-inner transition-transform duration-1000 ${
                isBreathing ? currentPhase.scale : 'scale-100'
              }`}
            >
              <span className="text-sm font-bold text-blue-950">
                {isBreathing ? currentPhase.label : 'Ready'}
              </span>
              <span className="mt-1 text-2xl font-extrabold text-blue-900">
                {isBreathing ? `${secondsLeft}s` : '—'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleToggleBreathing}
            className="w-full rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            {isBreathing ? 'Pause Breathing Timer' : 'Start Breathing Timer'}
          </button>
        </div>

        {/* 5-4-3-2-1 Sensory Grounding */}
        <div className="flex flex-col justify-between space-y-4 rounded-xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm">
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold text-slate-950">5-4-3-2-1 Sensory Reset</h2>
            <p className="text-sm text-slate-700">
              Tap each line as you quietly notice it in your surroundings.
            </p>
          </div>

          <ul className="space-y-2.5">
            {GROUNDING_STEPS.map((step) => {
              const done = Boolean(checkedSteps[step.count]);
              return (
                <li key={step.count}>
                  <button
                    type="button"
                    onClick={() => toggleGroundingStep(step.count)}
                    className={`flex w-full items-center gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition ${
                      done
                        ? 'border-green-700/40 bg-green-50/90 text-slate-600 line-through'
                        : 'border-slate-300/90 bg-white/90 text-slate-900 hover:border-sky-600'
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        done ? 'bg-green-700 text-white' : 'bg-blue-900 text-white'
                      }`}
                    >
                      {step.count}
                    </span>
                    <span className="font-medium">{step.prompt}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={() => setCheckedSteps({})}
            className="w-full rounded-lg border border-slate-300 bg-white/90 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-white"
          >
            Reset Checklist
          </button>
        </div>
      </div>

      {/* Private Thought Unhooking Scratchpad */}
      <div className="space-y-3 rounded-xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-950">Thought Unhooking Scratchpad</h2>
            <p className="text-sm text-slate-700">
              Offload sticky thoughts here, then clear the page when you are ready. Nothing leaves
              your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setScratchpad('')}
            disabled={!scratchpad}
            className="rounded-lg border border-slate-300 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            Clear &amp; Let Go
          </button>
        </div>

        <textarea
          rows={4}
          value={scratchpad}
          onChange={(e) => setScratchpad(e.target.value)}
          placeholder="Write whatever is looping in your head..."
          className="w-full rounded-lg border border-slate-300/90 bg-white/95 p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none"
        />
      </div>

      <p className="text-center text-xs leading-relaxed text-slate-800">
        These tools are designed for everyday self-regulation and reflection, not medical or
        clinical care. If you are in immediate distress, please reach out to a qualified professional
        or local crisis support line.
      </p>
    </section>
  );
}