import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { focusRing } from '@/components/coding/CodingHero';
import { waLink, WA_WEBSITE_TEXT } from '@/lib/whatsapp';
import { WhatsAppGlyph } from '@/components/WhatsAppButton';

const WORK_PATH = '/coding/work';
const EMAIL = 'raghavsobti37@gmail.com';
const RESUME = '/resumes/raghav-creative-technologist-resume.pdf';

const linkClass = `font-body text-sm text-muted-foreground hover:text-foreground transition-colors ${focusRing}`;
const btn = `inline-flex items-center gap-2 h-9 px-4 rounded-full font-display text-sm font-medium transition-colors active:translate-y-px ${focusRing}`;
/** Film portfolio uses the film side's linen and ink, so it reads as a different place. */
const filmBtn = `${btn} bg-[#ebe5d8] text-[#131c33] hover:bg-[#ded4c1]`;
const waBtn = `${btn} bg-[#25D366] text-white hover:bg-[#1ebe5b]`;
const mailBtn = `${btn} bg-accent text-accent-foreground hover:bg-accent/90`;

/** rags.dev header: Work, Stack, Résumé, Film portfolio, WhatsApp, Email me. Nothing else. */
export const CodingNavigation = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const onWork = /^\/(coding|dev)\/work/.test(pathname);
  const stackHref = onHome ? '#stack' : '/#stack';
  const close = () => setOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md" aria-label="Main">
      <div className="mx-auto flex h-16 items-center justify-between gap-6 px-[clamp(16px,3.2vw,48px)]">
        <Link to="/" className={`font-display text-xl font-bold tracking-tight ${focusRing}`}>
          RAGS<span className="text-accent">.</span>DEV
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link to={WORK_PATH} aria-current={onWork ? 'page' : undefined} className={`${linkClass} ${onWork ? 'text-foreground' : ''}`}>
            Work
          </Link>
          <a href={stackHref} className={linkClass}>Stack</a>
          <a href={RESUME} target="_blank" rel="noreferrer" className={linkClass}>Résumé</a>
          <Link to="/film" className={filmBtn}>Film portfolio</Link>
          <a href={waLink(WA_WEBSITE_TEXT)} target="_blank" rel="noopener noreferrer" className={waBtn}>
            <WhatsAppGlyph className="h-4 w-4" />
            WhatsApp
          </a>
          <a href={`mailto:${EMAIL}`} className={mailBtn}>Email me</a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className={`md:hidden p-2 text-foreground ${focusRing}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="flex flex-col gap-5 px-6 py-6">
            <Link to={WORK_PATH} onClick={close} className="font-display text-2xl text-foreground">Work</Link>
            <a href={stackHref} onClick={close} className="font-display text-2xl text-foreground">Stack</a>
            <a href={RESUME} target="_blank" rel="noreferrer" className="font-display text-2xl text-foreground">Résumé</a>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/film" onClick={close} className={filmBtn}>Film portfolio</Link>
              <a href={waLink(WA_WEBSITE_TEXT)} target="_blank" rel="noopener noreferrer" className={waBtn}>
                <WhatsAppGlyph className="h-4 w-4" />
                WhatsApp
              </a>
              <a href={`mailto:${EMAIL}`} className={mailBtn}>Email me</a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
