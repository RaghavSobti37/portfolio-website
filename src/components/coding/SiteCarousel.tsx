import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, type PanInfo } from 'framer-motion';
import { allCodingProjects } from '@/data/codingProjects';

/**
 * Client sites with strong hero pages, in display order.
 * `shot` is a 1600×900 → 1280×720 (exact 16:9) capture of the live hero, so nothing is cropped.
 * `from` / `to` are sampled from each site's own hero and paint the mat around the screenshot.
 */
const SHOWCASE: { id: string; from: string; to: string }[] = [
  { id: 'tsc', from: '#0f4a45', to: '#c8611f' },
  { id: 'dattadham', from: '#3a1c12', to: '#b3202a' },
  { id: 'balaji', from: '#0b2545', to: '#f5c400' },
  { id: 'kalla', from: '#3b2618', to: '#d4a574' },
  { id: 'coreknot', from: '#0f4d3f', to: '#efe7dc' },
  { id: 'shrim', from: '#1d4d2c', to: '#c99a2e' },
  { id: 'gauganga', from: '#1f5c4d', to: '#f2a33a' },
  { id: 'destiny', from: '#1f6fd1', to: '#f5b52e' },
  { id: 'rohit-sobti', from: '#161412', to: '#c9b79c' },
];

const sites = SHOWCASE.flatMap(({ id, from, to }) => {
  const p = allCodingProjects.find((x) => x.id === id);
  if (!p?.website) return [];
  return [
    {
      id,
      from,
      to,
      title: p.title,
      url: p.website,
      shot: `/hero-sites/${id}.jpg`,
      host: p.website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
    },
  ];
});

type Site = (typeof sites)[number];

const AUTOPLAY_MS = 3800;
const SWIPE_PX = 50;

/**
 * Position of a card relative to the active one, wrapped into -n/2..n/2.
 * +1 is the NEXT site (shown on the left), -1 the PREVIOUS (shown on the right),
 * so advancing slides everything from left to right.
 */
const offsetOf = (i: number, active: number, n: number) => {
  let d = (i - active) % n;
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  return d;
};

const layout = (offset: number) => {
  const abs = Math.abs(offset);
  if (offset === 0) return { x: '0%', scale: 1, opacity: 1, zIndex: 30, filter: 'brightness(1)' };
  if (abs === 1)
    return {
      // next on the left, previous on the right
      x: offset > 0 ? '-42%' : '42%',
      scale: 0.74,
      opacity: 0.6,
      zIndex: 20,
      filter: 'brightness(0.7)',
    };
  return {
    x: offset > 0 ? '-80%' : '80%',
    scale: 0.6,
    opacity: 0,
    zIndex: 10,
    filter: 'brightness(0.6)',
  };
};

/** Coloured, softly rounded mat with the exact-16:9 screenshot inside it. */
const Frame = ({ site, glow, load, priority }: { site: Site; glow?: boolean; load: boolean; priority?: boolean }) => (
  <span
    className="block h-full w-full rounded-xl p-[2.5%]"
    style={{
      background: `linear-gradient(135deg, ${site.from}, ${site.to})`,
      boxShadow: glow ? `0 24px 60px -18px ${site.to}99, 0 10px 30px -12px ${site.from}cc` : undefined,
    }}
  >
    {/* Off-screen cards get no src until they are about to be shown, so the first paint only
        downloads the three visible screenshots. The 16:9 box keeps the layout stable meanwhile. */}
    <img
      src={load ? site.shot : undefined}
      alt={`${site.title} website hero`}
      draggable={false}
      decoding="async"
      {...(priority ? { fetchpriority: 'high' } : {})}
      width={1280}
      height={720}
      className="block aspect-video h-auto w-full rounded-md bg-black/20 object-cover shadow-lg shadow-black/30"
    />
  </span>
);

/** Colours for the caption, dots and arrows: dark for rags.dev, light for the film side. */
const TONES = {
  dark: { '--sc-fg': 'hsl(var(--foreground))', '--sc-muted': 'hsl(var(--muted-foreground))', '--sc-line': 'hsl(var(--border))', '--sc-accent': 'hsl(var(--primary))' },
  light: { '--sc-fg': '#131c33', '--sc-muted': '#6d6253', '--sc-line': '#d2c8b4', '--sc-accent': '#2445d4' },
} as const;

export const SiteCarousel = ({ tone = 'dark' }: { tone?: keyof typeof TONES }) => {
  const n = sites.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const dragged = useRef(false);
  // Indexes whose screenshot may load: the visible three, then two ahead of the active card as it moves.
  const [ready, setReady] = useState<Set<number>>(() => new Set([0, 1 % n, (n - 1) % n]));
  useEffect(() => {
    const want = [-2, -1, 0, 1, 2].map((d) => (active + d + n) % n);
    // Delay the look-ahead so it never competes with the first paint.
    const t = window.setTimeout(
      () => setReady((prevSet) => (want.every((i) => prevSet.has(i)) ? prevSet : new Set([...prevSet, ...want]))),
      1200,
    );
    return () => window.clearTimeout(t);
  }, [active, n]);

  // Advancing = bring the left (next) card into the centre: motion runs left → right.
  const next = useCallback(() => setActive((a) => (a + 1) % n), [n]);
  const prev = useCallback(() => setActive((a) => (a - 1 + n) % n), [n]);

  useEffect(() => {
    if (paused || reduceMotion || n < 2) return;
    const t = window.setInterval(next, AUTOPLAY_MS);
    return () => window.clearInterval(t);
  }, [paused, reduceMotion, next, n]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x > SWIPE_PX) next();
    else if (info.offset.x < -SWIPE_PX) prev();
    // Let the click that ends a drag be ignored.
    window.setTimeout(() => (dragged.current = false), 0);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    // Left arrow shows what sits on the left (next), right arrow what sits on the right (previous).
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      prev();
    }
  };

  if (n === 0) return null;
  const current = sites[active];

  return (
    <div
      className="relative select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={onKeyDown}
      style={TONES[tone] as React.CSSProperties}
      role="region"
      aria-roledescription="carousel"
      aria-label="Websites I have built"
    >
      <div className="relative py-[3%]">
        {/* Spacer: gives the stage the height of one 16:9 card (plus its mat). */}
        <div className="mx-auto w-[66%] aspect-[16/9.4]" aria-hidden />

        {sites.map((site, i) => {
          const offset = offsetOf(i, active, n);
          const isCenter = offset === 0;
          const visible = Math.abs(offset) <= 1;
          const look = layout(offset);

          return (
            <motion.div
              key={site.id}
              className="absolute top-[3%] left-[17%] w-[66%]"
              initial={false}
              animate={look}
              style={{ zIndex: look.zIndex }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 170, damping: 26, mass: 0.9, opacity: { duration: 0.5 } }
              }
              drag={isCenter ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.35}
              onDragStart={() => (dragged.current = true)}
              onDragEnd={onDragEnd}
              aria-hidden={!visible}
            >
              {isCenter ? (
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  draggable={false}
                  onClick={(e) => dragged.current && e.preventDefault()}
                  className="block rounded-xl transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--sc-accent)]"
                  aria-label={`Open ${site.title} (${site.host}) in a new tab`}
                  title={`${site.title} — open ${site.host}`}
                >
                  <Frame site={site} glow load={ready.has(i)} priority={i === 0} />
                </a>
              ) : (
                <button
                  type="button"
                  tabIndex={visible ? 0 : -1}
                  onClick={() => setActive(i)}
                  className="block w-full rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--sc-accent)]"
                  aria-label={`Show ${site.title}`}
                >
                  <Frame site={site} load={ready.has(i)} />
                </button>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-center gap-4">
        <ArrowButton label="Next site" onClick={next} dir="left" />
        <div className="flex items-center gap-1.5">
          {sites.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show ${s.title}`}
              aria-current={i === active}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? 'w-6 bg-[color:var(--sc-accent)]' : 'w-1.5 bg-[color:var(--sc-muted)] opacity-40 hover:opacity-80'
              }`}
            />
          ))}
        </div>
        <ArrowButton label="Previous site" onClick={prev} dir="right" />
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {current.title}, {active + 1} of {n}
      </p>
    </div>
  );
};

const ArrowButton = ({ label, onClick, dir }: { label: string; onClick: () => void; dir: 'left' | 'right' }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className="grid h-9 w-9 place-items-center rounded-full border border-[color:var(--sc-line)] text-[color:var(--sc-fg)] transition-colors hover:border-[color:var(--sc-accent)] hover:text-[color:var(--sc-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--sc-accent)]"
  >
    {dir === 'left' ? '←' : '→'}
  </button>
);
