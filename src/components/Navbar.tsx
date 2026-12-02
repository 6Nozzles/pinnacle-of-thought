import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/quizzes', label: 'Conditions & Quizzes' },
  { to: '/iq-test', label: 'IQ & Reasoning Test' },
  { to: '/mindfulness', label: 'Mindfulness Exercises' },
  { to: '/get-help', label: 'Get Help'},
  { to: '/about-page', label: 'About' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Shrink width slightly on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-close centered menu after 7 seconds
  useEffect(() => {
    if (!menuOpen) return;

    const timer = window.setTimeout(() => {
      setMenuOpen(false);
    }, 7000);

    return () => window.clearTimeout(timer);
  }, [menuOpen]);

  return (
    <>
      <header className=" inset-x-0 fixed top-0  z-30 mb-6 flex justify-center">
        <div
          className={`flex items-center justify-between rounded-2xl border border-sky-200/60 bg-sky-600/35 px-3 py-1 shadow-sm backdrop-blur-md transition-all duration-300 ${
            scrolled ? 'w-[92%] max-w-4xl bg-sky-700/45 shadow-md' : 'w-full '
          }`}
        >
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="text-sm sm:text-base font-bold uppercase tracking-wider text-white"
          >
            Pinnacle of Thought
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="center-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="rounded-lg p-2 text-blue-950 transition hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.2}
            >
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Centered Overlay Menu (Auto-closes after 7s) */}
      {menuOpen && (
        <div
          id="center-nav-menu"
          role="dialog"
          aria-label="Site navigation"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/35 p-4 backdrop-blur-xs"
        >
          <nav
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-white/80 bg-sky-900/85 p-6 text-center text-white shadow-xl backdrop-blur-md"
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-sky-200">
              Menu
            </p>

            <ul className="space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 text-base font-semibold transition ${
                        isActive
                          ? 'bg-white text-blue-950 shadow-xs'
                          : 'bg-white/10 text-white hover:bg-white/25'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
}