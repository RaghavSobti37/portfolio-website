import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '@/styles/studio.css';
import '@/styles/dev.css';
import { CodingNavigation } from '@/components/coding/CodingNavigation';
import { SiteCarousel } from '@/components/coding/SiteCarousel';
import { stack } from '@/components/coding/CodingSkills';
import { timeline, certifications } from '@/components/coding/CodingExperience';
import { StudioCta } from '@/components/studio/Studio';
import { Seo } from '@/components/Seo';
import { allCodingProjects, codingProjects, GITHUB_USER } from '@/data/codingProjects';
import { waLink, WA_WEBSITE_TEXT } from '@/lib/whatsapp';

const EMAIL = 'raghavsobti37@gmail.com';

/** Sites with an uncropped 16:9 hero capture in /public/hero-sites. */
const HERO_SHOTS = new Set(['tsc', 'coreknot', 'shrim', 'kalla', 'destiny', 'balaji', 'dattadham', 'gauganga', 'rohit-sobti']);

const KIND_LABEL = { client: 'Client site', product: 'Product', experiment: 'Experiment' } as const;

/** Every build, live client sites first. */
const BUILDS = [...allCodingProjects]
  .sort((a, b) => Number(!!b.website) - Number(!!a.website) || (a.kind === 'client' ? -1 : b.kind === 'client' ? 1 : 0))
  .map((p) => ({
    id: p.id,
    title: p.title,
    note: p.client && !p.client.startsWith(p.title) && !p.title.startsWith(p.client) ? p.client : KIND_LABEL[p.kind],
    tech: p.tech.slice(0, 3).join(', '),
    tag: p.website ? 'Live ↗' : p.github ? 'Code ↗' : '',
    href: p.website ?? p.github ?? '/coding/work',
    shot: HERO_SHOTS.has(p.id) ? `/hero-sites/${p.id}.jpg` : p.frame,
    line: p.impact ?? p.description,
  }));

const SERVICES = [
  ['Business websites', 'Company, export and contractor sites that turn visitors into enquiries.', 'business-website-design'],
  ['Your first website', 'A clear, fast site connected to WhatsApp and email, and yours to own.', 'small-business-website-designer'],
  ['Web apps and dashboards', 'Internal tools, ERPs and first versions of products.', 'web-app-development'],
  ['Front end', 'React, Next.js and TypeScript, from your design file or mine.', 'front-end-developer'],
  ['Back end', 'APIs, databases, logins and automation in Node.js.', 'back-end-developer'],
  ['Redesign, speed and SEO', 'Fix a slow or dated site while protecting its search traffic.', 'website-redesign-seo'],
] as const;

const liveCount = codingProjects.filter((p) => p.website).length;

const Coding = () => {
  const { hash } = useLocation();
  const [hover, setHover] = useState(0);
  /* Links from other pages land here as /#section; scroll once the page has rendered. */
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 50);
    return () => window.clearTimeout(t);
  }, [hash]);

  const peek = BUILDS[hover];

  return (
    <>
    {/* Outside .st so the studio link reset doesn't recolour the nav buttons. */}
    <CodingNavigation />
    <div className="st st-dev">
      <Seo
        title="Raghav Raj Sobti | Website Designer & Developer in Mumbai, Working Worldwide · BluePolaroid"
        description="Raghav Raj Sobti (BluePolaroid) designs and builds websites, web apps and dashboards in Next.js, React, TypeScript and Node.js. Based in Mumbai, available worldwide."
        path="/"
      />

      <main id="top">
        <section className="st-hero">
          <div>
            <h1>
              I design and build websites <em>and web apps.</em>
            </h1>
            <p className="st-sub">
              Website designer and full-stack developer in Mumbai, working worldwide. Client websites, dashboards and
              automation, front end and back end.
            </p>
            <div className="st-hero-cta">
              <a className="p" href={waLink(WA_WEBSITE_TEXT)} target="_blank" rel="noopener noreferrer">
                Hire me for a website
              </a>
              <a href="#builds">See the builds</a>
            </div>
          </div>
          <SiteCarousel />
        </section>

        <div className="st-facts">
          <span><b>{allCodingProjects.length}</b>Builds on this page</span>
          <span><b>{liveCount}</b>Live in production</span>
          <span><b>B.Tech</b>Computer Science, BML Munjal University</span>
          <a href="#contact">Available for projects →</a>
        </div>

        <div className="st-h2" id="builds">
          <h2>Builds</h2>
          <Link to="/coding/work">All projects in detail</Link>
        </div>
        <div className="st-films">
          <ul className="st-index">
            {BUILDS.map((b, i) => (
              <li key={b.id}>
                <a
                  className="st-row"
                  href={b.href}
                  target={b.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                >
                  <span className="t">
                    {b.title}
                    <em>{b.note}</em>
                  </span>
                  <span className="r">{b.tech}</span>
                  <span className="y">{b.tag}</span>
                </a>
              </li>
            ))}
          </ul>
          <aside className="st-peek" aria-hidden="true">
            {peek.shot ? (
              <div className="shot">
                <img key={peek.id} src={peek.shot} alt="" loading="lazy" />
              </div>
            ) : (
              <div className="shot empty">{peek.title}</div>
            )}
            <p>{peek.line}</p>
          </aside>
        </div>

        <section className="st-blue">
          <div className="st-h2">
            <h2>What I can build for you</h2>
            <a href="/coding/services">All services and locations</a>
          </div>
          <ul className="st-list">
            {SERVICES.map(([name, line, slug]) => (
              <li key={slug}>
                <a href={`/coding/services/${slug}`}>
                  <b>{name}</b>
                  <span>{line}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="st-h2" id="stack">
          <h2>Stack</h2>
        </div>
        <div className="st-credits">
          {stack.map((g) => (
            <p key={g.title}>
              <span>{g.title}.</span> {g.skills.join(', ')}.
            </p>
          ))}
        </div>

        <div className="st-h2" id="experience">
          <h2>Experience</h2>
        </div>
        <ol className="st-xp">
          {timeline.map((t) => (
            <li key={t.title}>
              <time>{t.date}</time>
              <div>
                <b>{t.title}</b>
                <p>{t.description}</p>
              </div>
            </li>
          ))}
          {certifications.map((c) => (
            <li key={c.title}>
              <time>{c.date}</time>
              <div>
                <b>{c.title}</b>
                <p>Certification, {c.org}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="st-h2" id="activity">
          <h2>Commit history</h2>
          <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>
        <a className="st-chart" href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer">
          <img
            src={`https://ghchart.rshah.org/3b7be0/${GITHUB_USER}`}
            alt={`${GITHUB_USER} GitHub contribution chart for the last year`}
            loading="lazy"
          />
        </a>
      </main>

      <footer id="contact" className="st-contact">
        <p>Need a website or a web app? Tell me what it is for and when you need it.</p>
        <a className="mail" href={`mailto:${EMAIL}?subject=${encodeURIComponent('Website enquiry')}`}>
          {EMAIL}
        </a>
        <div className="links">
          <a href={waLink(WA_WEBSITE_TEXT)} target="_blank" rel="noopener noreferrer">WhatsApp +91 85914 99393</a>
          <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/raghav-raj-sobti/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="/resumes/raghav-creative-technologist-resume.pdf" target="_blank" rel="noreferrer">Résumé</a>
          <Link to="/film">Film portfolio</Link>
        </div>
        <small>© {new Date().getFullYear()} Raghav Raj Sobti · BluePolaroid · Mumbai</small>
      </footer>
      <StudioCta />
    </div>
    </>
  );
};

export default Coding;
