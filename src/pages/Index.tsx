import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { StudioHeader, StudioContact, StudioCta } from '@/components/studio/Studio';
import { LoopMedia, sourceUrl } from '@/components/studio/LoopMedia';
import { projects } from '@/data/projects';
import { allCodingProjects } from '@/data/codingProjects';
import { waLink, WA_WEBSITE_TEXT } from '@/lib/whatsapp';

/** The films that open the site, in this order. Looked up by title so the data stays in one place. */
const SELECTED: { title: string; name?: string; with?: string; role: string; loop?: string }[] = [
  { title: 'NH7 Weekender · Aashiqana', name: 'NH7 Weekender', with: 'Premise', role: 'Creative director' },
  { title: 'Ek Kamra', with: 'music video', role: 'Director, cinematographer' },
  { title: 'GauGanga', with: 'AI film', role: 'AI filmmaker' },
  { title: 'The Last Page', with: 'Talwiinder, Pal Pal', role: 'Director' },
  { title: '90 Seconds with Aditya Gadhvi', name: '90 Seconds With', with: 'artist series', role: 'Shot and cut' },
  { title: 'NH7 Weekender · The Team', name: 'The Team', with: 'NH7 Weekender', role: 'Creative director' },
  { title: 'Samarpan Jim Corbett set', name: 'Samarpan', with: 'live at Jim Corbett', role: 'Live film' },
  { title: 'Narazi', with: 'black and white', role: 'Cinematographer' },
  { title: 'Fanna Fillah', with: 'EBC Originals', role: 'Assistant director' },
  { title: 'Khwaab', with: 'EBC Originals', role: 'Assistant director' },
];

/** Hero strip: four loops from the latest work. */
const HERO = [
  { loop: '/loops/nh7.mp4', url: 'https://www.instagram.com/reel/DWY8k8Jj79k/', label: 'NH7 Weekender' },
  { loop: '/loops/vichaar.mp4', url: 'https://www.instagram.com/reel/DbiexjeO0l-/', label: 'Vichaar' },
  { loop: '/loops/aditya.mp4', url: 'https://www.instagram.com/reel/DYZpxenwlot/', label: 'Aditya Gadhvi' },
  { loop: '/loops/laksh.mp4', url: 'https://www.instagram.com/reel/DHdxbxSTuAu/', label: 'Laksh' },
];

/** Faces from Raghav's own interview films, so the names stick. */
const ARTISTS: { name: string; img: string; url: string }[] = [
  { name: 'Gini', img: '/thumbnails/ig-DaS166SBKj-.jpg', url: 'https://www.instagram.com/reel/DaS166SBKj-/' },
  { name: 'Aditya Gadhvi', img: '/thumbnails/ig-DYZpxenwlot.jpg', url: 'https://www.instagram.com/reel/DYZpxenwlot/' },
  { name: 'Vichaar', img: '/thumbnails/ig-DbiexjeO0l-.jpg', url: 'https://www.instagram.com/reel/DbiexjeO0l-/' },
  { name: 'Maan Panu', img: '/thumbnails/ig-DcgVDvltpxP.jpg', url: 'https://www.instagram.com/reel/DcgVDvltpxP/' },
  { name: 'Ankur Tewari', img: '/thumbnails/Image-665.jpg', url: 'https://www.instagram.com/reel/DMXy444xFMx/' },
  { name: 'Raiez Khan', img: '/thumbnails/ig-Dbs-xEOJh_j.jpg', url: 'https://www.instagram.com/reel/Dbs-xEOJh_j/' },
  { name: 'Laksh', img: '/thumbnails/professional-videographer-storyteller-interview-laksh.jpg', url: 'https://www.instagram.com/reel/DHdxbxSTuAu/' },
  { name: 'Garvit x Priyansh', img: '/thumbnails/ig-DZ7pI89Pun1.jpg', url: 'https://www.instagram.com/reel/DZ7pI89Pun1/' },
  { name: 'JAHNVI', img: '/thumbnails/professional-videographer-artist-interview-jahnvi.jpg', url: 'https://www.instagram.com/reel/DJPJWiMTcIl/' },
  { name: 'Karun', img: '/thumbnails/karun.jpg', url: 'https://www.instagram.com/reel/DM0AVz2TRmw/' },
  { name: 'Sinash', img: '/thumbnails/ig-DNLZmU2T5bZ.jpg', url: 'https://www.instagram.com/reel/DNLZmU2T5bZ/' },
  { name: 'Samarpan', img: '/thumbnails/professional-videographer-band-showreel-samarpan.jpg', url: 'https://www.instagram.com/reel/DKH4RVozCiU/' },
  { name: 'Nikamma', img: '/thumbnails/professional-videographer-artist-interview-nikamma.jpg', url: 'https://www.instagram.com/reel/DK4jBv5zNV_/' },
  { name: 'Muzzle', img: '/thumbnails/professional-videographer-artist-interview-muzzle.jpg', url: 'https://www.instagram.com/reel/DKkIxRyzc0H/' },
];

/** Logo files go in /public/logos; until one is there the name is set as a wordmark. */
const CLIENTS: { name: string; logo?: string }[] = [
  { name: 'NH7 Weekender' },
  { name: 'Premise' },
  { name: 'Havells mYOUsic' },
  { name: 'EBC Originals' },
  { name: 'ArtisteFirst' },
  { name: 'The Shakti Collective' },
  { name: 'Bandhan' },
  { name: 'Shri Kshetra Dattadham' },
];

const SERVICES = [
  ['Business websites', 'Company, export and contractor sites that turn visitors into enquiries.', 'business-website-design'],
  ['Small business sites', 'A clear, fast site connected to WhatsApp and email, and yours to own.', 'small-business-website-designer'],
  ['Web apps and dashboards', 'Internal tools, ERPs and first versions of products.', 'web-app-development'],
  ['Front end', 'React, Next.js and TypeScript, from your design file or mine.', 'front-end-developer'],
  ['Back end', 'APIs, databases, logins and automation in Node.js.', 'back-end-developer'],
  ['Redesign, speed and SEO', 'Fix a slow or dated site while protecting its search traffic.', 'website-redesign-seo'],
] as const;

/** Live websites shown on the home page. Looked up by id so names and links stay in one place. */
const SITES = ['tsc', 'coreknot', 'shrim', 'kalla', 'destiny', 'balaji', 'photo-cleaner']
  .map((id) => allCodingProjects.find((p) => p.id === id))
  .filter((p): p is (typeof allCodingProjects)[number] => Boolean(p));

const Index = () => {
  const location = useLocation();
  const [hover, setHover] = useState<number | null>(null);

  // Header links like About land here from other pages with a section to scroll to.
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (target) setTimeout(() => document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' }), 400);
  }, [location.state]);

  const rows = SELECTED.map((s) => ({ ...s, p: projects.find((p) => p.title === s.title) })).filter(
    (r): r is typeof r & { p: (typeof projects)[number] } => Boolean(r.p)
  );
  const hovered = hover !== null ? rows[hover] : null;

  return (
    <div className="st">
      <Seo
        title="Website Designer & Developer in Mumbai, Working Worldwide | Raghav Raj Sobti, BluePolaroid"
        description="Raghav Raj Sobti (BluePolaroid) is a website designer and full-stack developer in Mumbai, available worldwide. Fast, search-ready websites and web apps in Next.js and React. Also a filmmaker."
        path="/"
        type="profile"
      />
      <StudioHeader />

      <main>
        <section className="st-hero">
          <div>
            <h1>I design and build websites.</h1>
            <p className="st-sub">
              Websites and web apps, designed and coded by Raghav Raj Sobti. Based in Mumbai, working worldwide.
            </p>
            <div className="st-hero-cta">
              <a className="p" href={waLink(WA_WEBSITE_TEXT)} target="_blank" rel="noreferrer">
                Get a website quote
              </a>
              <a href="/coding/services">What I build</a>
            </div>
          </div>
          <a className="st-hero-site" href={SITES[0].website} target="_blank" rel="noreferrer">
            <img src={SITES[0].frame} alt="The Shakti Collective website home page" width="1200" height="675" />
            <span>The Shakti Collective, live site</span>
          </a>
        </section>
        <div className="st-facts">
          <span>Design, front end and back end</span>
          <span>Next.js, React, TypeScript, Node.js</span>
          <span>You own the domain and the code</span>
          <a href="#contact">Available for projects</a>
        </div>

        <div className="st-h2">
          <h2>Live websites and web apps</h2>
          <Link to="/coding/work">All web projects</Link>
        </div>
        <ul className="st-sites">
          {SITES.slice(1).map((p) => (
            <li key={p.id}>
              <a href={p.website} target="_blank" rel="noreferrer">
                <img src={p.frame} alt={`${p.title} website`} loading="lazy" width="800" height="500" />
                <b>{p.title}</b>
                <span>{p.tech.slice(0, 3).join(', ')}</span>
              </a>
            </li>
          ))}
        </ul>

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

        <div className="st-h2">
          <h2>I also make films</h2>
          <Link to="/work">All work, reels and photos</Link>
        </div>
        <div className="st-reel">
          <div className="st-strip">
              {HERO.map((h) => (
                <a key={h.label} href={h.url} target="_blank" rel="noreferrer" aria-label={`${h.label} on Instagram`}>
                  <LoopMedia url={h.url} image={h.loop.replace('.mp4', '.jpg')} loop={h.loop} alt={h.label} />
                  <span>{h.label}</span>
                </a>
              ))}
            </div>
        </div>
        <div className="st-films" onMouseLeave={() => setHover(null)}>
          <ul className="st-index">
            {rows.map(({ p, name, with: w, role, loop }, i) => (
              <li key={p.id}>
                <a
                  className="st-row"
                  href={sourceUrl(p.videoUrl)}
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => setHover(i)}
                >
                  <LoopMedia url={p.videoUrl} image={p.image} loop={loop} alt="" className="thumb" />
                  <span className="t">
                    {name ?? p.title}
                    {w && <em>{w}</em>}
                  </span>
                  <span className="r">{role}</span>
                  <span className="y">{p.year}</span>
                </a>
              </li>
            ))}
          </ul>
          <aside className="st-peek" aria-hidden="true">
            {hovered ? (
              <LoopMedia key={hovered.p.id} url={hovered.p.videoUrl} image={hovered.p.image} loop={hovered.loop} alt="" />
            ) : (
              <LoopMedia url={rows[0].p.videoUrl} image={rows[0].p.image} loop={rows[0].loop} alt="" />
            )}
          </aside>
        </div>

        <div className="st-h2">
          <h2>Artists in front of my camera</h2>
        </div>
        <ul className="st-faces">
          {ARTISTS.map((a) => (
            <li key={a.name}>
              <a href={a.url} target="_blank" rel="noreferrer">
                <LoopMedia url={a.url} image={a.img} alt={a.name} />
                <span>{a.name}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="st-h2">
          <h2>Made for</h2>
        </div>
        <ul className="st-logos">
          {CLIENTS.map((c) => (
            <li key={c.name}>{c.logo ? <img src={c.logo} alt={c.name} /> : <span>{c.name}</span>}</li>
          ))}
        </ul>

        <div className="st-h2" id="about">
          <h2>About</h2>
        </div>
        <section className="st-about">
          <img src="/gallery/about-bts.jpg" alt="Raghav directing on location" loading="lazy" />
          <div>
            <p className="lead">
              I’m Raghav. I design and build websites and web apps from Mumbai, and I also direct and shoot music films.
            </p>
            <p>
              I started on set as an assistant director on music films for EBC Originals and ArtisteFirst, then picked
              up the camera for independent artists and festivals. In 2025 I trained in cinematography at the New York
              Film Academy. This year I creative-directed NH7 Weekender’s films and made GauGanga, a nine-minute AI
              film.
            </p>
            <p>
              I have a B.Tech in computer science, and I build and run the web side of The Shakti Collective. Working
              with one person from first idea to launch keeps things fast and personal.
            </p>
            <dl>
              <dt>Now</dt>
              <dd>Creative technologist, The Shakti Collective</dd>
              <dt>2026</dt>
              <dd>Creative director, NH7 Weekender films. AI film, GauGanga.</dd>
              <dt>2025</dt>
              <dd>Directed Ek Kamra and The Last Page. Cinematography, NYFA.</dd>
              <dt>2023–24</dt>
              <dd>Assistant director, Rooh, Khwaab, Aabruu, Dhamaal.</dd>
              <dt>Tools</dt>
              <dd>Next.js, React, TypeScript, Node.js. Own camera kit, DaVinci Resolve.</dd>
            </dl>
          </div>
        </section>
      </main>

      <StudioContact />
      <StudioCta />
    </div>
  );
};

export default Index;
