import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github } from 'lucide-react';
import { CodingNavigation } from '@/components/coding/CodingNavigation';
import { CodingFooter } from '@/components/coding/CodingFooter';
import { focusRing } from '@/components/coding/CodingHero';
import { WhatsAppGlyph } from '@/components/WhatsAppButton';
import { Seo } from '@/components/Seo';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { allCodingProjects, type WorkKind } from '@/data/codingProjects';
import { waLink, WA_WEBSITE_TEXT } from '@/lib/whatsapp';

type Project = (typeof allCodingProjects)[number];
type Filter = 'all' | WorkKind;

const KIND_ORDER: WorkKind[] = ['client', 'product', 'experiment'];
const KIND_LABEL: Record<WorkKind, string> = {
  client: 'Client website',
  product: 'Web app / tool',
  experiment: 'Experiment',
};
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'client', label: 'Client websites' },
  { id: 'product', label: 'Web apps & tools' },
  { id: 'experiment', label: 'Experiments' },
];

/** Client websites first, then apps and tools, then experiments; live projects lead within each group. */
const PROJECTS = [...allCodingProjects].sort(
  (a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind) || Number(!!b.website) - Number(!!a.website),
);

const SERVICE_LINKS = [
  { href: '/coding/services', label: 'Website design & development services' },
  { href: '/coding/services/small-business-website-design', label: 'Small business website design' },
  { href: '/coding/services/freelance-web-developer', label: 'Remote freelance web developer' },
  { href: '/coding/services/website-designer-mumbai', label: 'Website designer in Mumbai' },
  { href: '/coding/services/best-website-designer-developer-india', label: 'Website designer & developer in India' },
];

const btnBase = `inline-flex items-center justify-center gap-2 min-h-11 px-4 font-display text-sm font-medium active:translate-y-px transition-colors ${focusRing}`;
const btnPrimary = `${btnBase} bg-accent text-accent-foreground hover:bg-accent/90`;
const btnGhost = `${btnBase} border border-border text-foreground hover:border-foreground/60`;
const waBtn = `inline-flex items-center gap-2 min-h-12 px-6 bg-[#25D366] text-white font-display font-medium hover:bg-[#1ebe5b] active:translate-y-px transition-colors ${focusRing}`;

const initials = (title: string) =>
  title
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

/** Real screenshot when we have one; otherwise a typographic card from the project's palette. */
const Cover = ({ p, className = '' }: { p: Project; className?: string }) => {
  if (p.frame) {
    return (
      <div className={`relative overflow-hidden bg-card ${className}`}>
        <img
          src={p.frame}
          alt={`${p.title} website screenshot`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top transition-[object-position,transform] duration-[2500ms] ease-out group-hover:object-bottom group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:object-top motion-reduce:group-hover:scale-100"
        />
      </div>
    );
  }
  const t = p.preview;
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: t.bg, color: t.text }}
      role="img"
      aria-label={`${p.title} cover`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: `linear-gradient(${t.muted} 1px, transparent 1px), linear-gradient(90deg, ${t.muted} 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
        }}
      />
      <span
        aria-hidden="true"
        className="absolute -right-3 -bottom-6 font-display font-bold leading-none text-[7.5rem] tracking-tighter transition-transform duration-700 ease-out group-hover:-translate-x-2 group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
        style={{ color: 'transparent', WebkitTextStroke: `1.5px ${t.accent}`, opacity: 0.55 }}
      >
        {initials(p.title)}
      </span>
      <div className="relative h-full flex flex-col justify-between p-5">
        <p className="font-mono-meta text-[10px] tracking-[0.18em]" style={{ color: t.muted }}>
          {t.eyebrow}
        </p>
        <div>
          <p className="font-display text-2xl font-bold leading-[1.05] whitespace-pre-line max-w-[75%]">{t.headline}</p>
          <span className="mt-3 block h-[3px] w-10" style={{ background: t.accent }} />
        </div>
      </div>
    </div>
  );
};

const Links = ({ p, size = 'sm' }: { p: Project; size?: 'sm' | 'lg' }) => (
  <div className="flex flex-wrap gap-2">
    {p.website && (
      <a href={p.website} target="_blank" rel="noreferrer" className={btnPrimary} onClick={(e) => e.stopPropagation()}>
        Visit site <ArrowUpRight size={16} aria-hidden="true" />
        <span className="sr-only"> for {p.title} (opens in a new tab)</span>
      </a>
    )}
    {p.github && (
      <a href={p.github} target="_blank" rel="noreferrer" className={btnGhost} onClick={(e) => e.stopPropagation()}>
        <Github size={16} aria-hidden="true" /> Code
        <span className="sr-only"> for {p.title} on GitHub</span>
      </a>
    )}
    {!p.website && !p.github && size === 'lg' && (
      <p className="font-body text-sm text-muted-foreground">Private client build. Ask me for a walkthrough.</p>
    )}
  </div>
);

/** Fades and lifts in once it scrolls into view; the delay staggers cards within a row. */
function useReveal<T extends Element>() {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return setShown(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, shown] as const;
}

const Card = ({ p, index, onOpen }: { p: Project; index: number; onOpen: () => void }) => {
  const [ref, shown] = useReveal<HTMLElement>();
  const style: CSSProperties = { transitionDelay: shown ? `${(index % 3) * 90}ms` : '0ms' };
  return (
    <article
      ref={ref}
      style={style}
      className={`group flex flex-col border border-border bg-card/40 transition-[opacity,transform,border-color] duration-700 ease-out hover:border-foreground/40 motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <button
        type="button"
        onClick={onOpen}
        className={`block text-left ${focusRing}`}
        aria-label={`More about ${p.title}`}
      >
        <div className="overflow-hidden border-b border-border">
          <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
            <Cover p={p} className="aspect-[16/10]" />
          </div>
        </div>
      </button>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <span className="text-accent">{KIND_LABEL[p.kind]}</span>
          {p.client && <> · {p.client}</>}
          {p.year && <> · {p.year}</>}
        </p>
        <h3 className="font-display text-2xl font-bold tracking-tight">
          <button type="button" onClick={onOpen} className={`min-h-11 text-left hover:text-accent transition-colors ${focusRing}`}>
            {p.title}
          </button>
        </h3>
        <p className="font-body text-sm text-muted-foreground leading-relaxed line-clamp-3">{p.description}</p>
        <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
          {p.tech.map((t) => (
            <li key={t} className="font-mono-meta text-[11px] px-2 py-1 border border-border text-foreground/80">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-2 flex flex-wrap items-center gap-2">
          <Links p={p} />
          <button
            type="button"
            onClick={onOpen}
            className={`min-h-11 px-2 font-body text-sm text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-accent transition-colors ${focusRing}`}
          >
            Details
          </button>
        </div>
      </div>
    </article>
  );
};

const CodingWork = () => {
  const [filter, setFilter] = useState<Filter>('all');
  const [openId, setOpenId] = useState<string | null>(null);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: PROJECTS.length, client: 0, product: 0, experiment: 0 };
    PROJECTS.forEach((p) => c[p.kind]++);
    return c;
  }, []);
  const visible = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.kind === filter);
  const open = PROJECTS.find((p) => p.id === openId) ?? null;
  const liveCount = PROJECTS.filter((p) => p.website).length;

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Seo
        title="Website & Web App Portfolio | Raghav Raj Sobti, Web Developer"
        description="See websites, web apps and tools designed and built by remote web developer Raghav Raj Sobti, with live links."
        path="/coding/work"
        image="https://bluepolaroid.com/project-frames/tsc.jpg"
      />
      <CodingNavigation />
      <main id="top">
        <section className="pt-28 md:pt-36 pb-10 md:pb-14">
          <div className="max-w-6xl mx-auto px-6">
            <p className="font-mono-meta text-xs uppercase tracking-[0.18em] text-accent">
              {counts.client} client websites · {liveCount} live · {PROJECTS.length} projects
            </p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.02] max-w-4xl [text-wrap:balance]">
              Websites &amp; web apps by Raghav Raj Sobti
            </h1>
            <p className="mt-5 max-w-xl font-body text-lg text-muted-foreground leading-relaxed">
              Every site and product I have designed and built, client work first. Open any card for details, the live site and the code.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={waLink(WA_WEBSITE_TEXT)} target="_blank" rel="noopener noreferrer" className={waBtn}>
                <WhatsAppGlyph className="w-5 h-5" />
                Hire me for a website
              </a>
              <Link
                to="/coding/services"
                className={`inline-flex items-center min-h-12 px-6 border border-border text-foreground font-display font-medium hover:border-foreground/60 active:translate-y-px transition-colors ${focusRing}`}
              >
                Services &amp; pricing
              </Link>
            </div>
          </div>
        </section>

        <section id="work" aria-label="Projects" className="pb-24 md:pb-28 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-6">
            <div
              role="group"
              aria-label="Filter projects"
              className="sticky top-16 z-30 -mx-6 px-6 py-3 mb-8 bg-background/90 backdrop-blur border-b border-border flex gap-2 overflow-x-auto [scrollbar-width:none]"
            >
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(f.id)}
                    className={`shrink-0 inline-flex items-center gap-2 min-h-11 px-4 border font-display text-sm transition-colors ${focusRing} ${
                      active
                        ? 'bg-foreground text-background border-foreground'
                        : 'border-border text-muted-foreground hover:text-foreground hover:border-foreground/50'
                    }`}
                  >
                    {f.label}
                    <span className={`font-mono-meta text-[11px] ${active ? 'text-background/60' : 'text-muted-foreground/70'}`}>
                      {counts[f.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div key={filter} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((p, i) => (
                <Card key={p.id} p={p} index={i} onOpen={() => setOpenId(p.id)} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 border-t border-border">
          <div className="max-w-6xl mx-auto px-6 grid gap-10 lg:grid-cols-2 lg:items-end">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight [text-wrap:balance]">
                Want a site like these?
              </h2>
              <p className="mt-4 max-w-md font-body text-muted-foreground leading-relaxed">
                Business websites, landing pages and internal tools, designed and built end to end. Message me with what you need.
              </p>
              <a href={waLink(WA_WEBSITE_TEXT)} target="_blank" rel="noopener noreferrer" className={`mt-8 ${waBtn}`}>
                <WhatsAppGlyph className="w-5 h-5" />
                Hire me for a website
              </a>
            </div>
            <ul className="border-t border-border">
              {SERVICE_LINKS.map((s) => (
                <li key={s.href} className="border-b border-border">
                  <Link
                    to={s.href}
                    className={`group flex items-center justify-between gap-4 min-h-14 py-3 font-display text-lg hover:text-accent transition-colors ${focusRing}`}
                  >
                    {s.label}
                    <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
              <li className="border-b border-border">
                <Link to="/coding" className={`group flex items-center justify-between gap-4 min-h-14 py-3 font-display text-lg hover:text-accent transition-colors ${focusRing}`}>
                  Dev portfolio and experience
                  <ArrowUpRight size={18} aria-hidden="true" className="shrink-0" />
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <div className="pb-28 md:pb-0">
          <CodingFooter />
        </div>
      </main>

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpenId(null)}>
        {open && (
          <DialogContent className="max-w-2xl w-[calc(100%-2rem)] max-h-[90dvh] overflow-y-auto p-0 gap-0 rounded-none sm:rounded-none border-border">
            <Cover p={open} className="aspect-[16/9] border-b border-border" />
            <div className="p-6 space-y-4">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <span className="text-accent">{KIND_LABEL[open.kind]}</span>
                {open.client && <> · {open.client}</>}
                {open.year && <> · {open.year}</>}
              </p>
              <DialogTitle className="font-display text-3xl font-bold tracking-tight">{open.title}</DialogTitle>
              {open.impact && <p className="font-body text-foreground/90 leading-relaxed">{open.impact}</p>}
              <DialogDescription className="font-body text-muted-foreground leading-relaxed">{open.description}</DialogDescription>
              {open.highlights && (
                <ul className="font-body text-sm text-muted-foreground space-y-1.5 list-disc pl-5 marker:text-accent">
                  {open.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
              <p className="font-mono-meta text-[13px] text-muted-foreground">{open.tech.join(', ')}</p>
              <Links p={open} size="lg" />
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
};

export default CodingWork;
