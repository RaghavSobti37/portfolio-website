// Generates static, crawlable web design & development pages into dist/ after `vite build`,
// plus crawlable fallbacks for the React routes and the sitemap.
// The old film, editing and shooting pages live in archive/film-service-pages.mjs and are not built.
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { WORLDWIDE_PAGES } from './web-pages-worldwide.mjs';

const SITE = 'https://bluepolaroid.com';
const OUT = join(process.cwd(), 'dist');
const EMAIL = 'raghavsobti37@gmail.com';
const WA = '918591499393';
const PHONE = '+91 85914 99393';


// Live websites Raghav has built — a static copy of the projects in src/data/codingProjects.ts
// that have a public `website`. Used by web pages via `sites: [...]` instead of `work`.
const S = {
  tsc: { t: 'The Shakti Collective', d: 'Next.js site for an artist-development academy — video backgrounds, interactive UI, mobile-first.', tech: 'Next.js · Tailwind CSS · Framer Motion', img: '/project-frames/tsc.jpg', url: 'https://theshakticollective.in' },
  shrim: { t: 'Shrim Exports', d: 'Export-business website with product catalogue and quote enquiries.', tech: 'React · TypeScript · Vercel', img: '/project-frames/shrim.jpg', url: 'https://www.shrimexport.com' },
  destiny: { t: 'Destiny Global', d: 'Business website with service storytelling and lead capture.', tech: 'React · JavaScript', img: '/project-frames/destiny.jpg', url: 'https://www.destinnyglobal.com' },
  balaji: { t: 'Kishor Bhamare Infrastructure', d: 'Corporate site for a road and civil construction contractor in Nashik.', tech: 'HTML · CSS · Vercel', img: '/project-frames/balaji.jpg', url: 'https://www.kishorbhamareinfra.com' },
  kalla: { t: 'House of Kalaa', d: 'Brand and product web experience with a crafted visual presentation.', tech: 'HTML · CSS · Vercel', img: '/project-frames/kalla.jpg', url: 'https://www.houseofkalaa.studio' },
  coreknot: { t: 'CoreKnot', d: 'Ops dashboard for tasks, attendance, inbox and team context.', tech: 'React · Clerk', img: '/project-frames/coreknot.png', url: 'https://tsccoreknot.com' },
  autoMailer: { t: 'Auto Mailer', d: 'Private, local-only email outreach workspace with sequences and follow-ups.', tech: 'JavaScript · MongoDB', img: '/project-frames/auto-mailer.jpg', url: 'https://auto-mailer-blue.vercel.app' },
  resumeGen: { t: 'Resume Generator', d: 'Connects GitHub, ranks projects against a role and builds a printable resume.', tech: 'React · GitHub API', img: '/project-frames/resume-gen.png', url: 'https://client-phi-ten-24.vercel.app' },
  photoCleaner: { t: 'Photo Cleaner', d: 'In-browser tool that groups duplicate and similar photos and exports the best as a ZIP.', tech: 'JavaScript · Browser APIs', img: '/project-frames/photo-cleaner.png', url: 'https://photo-cleaner-app.vercel.app' },
  woteat: { t: 'woTeaT', d: 'Food decision web app — what to eat, from preferences and a little randomness.', tech: 'JavaScript · Vercel', img: '/project-frames/woteat.jpg', url: 'https://woteat.vercel.app' },
};


// --- Coding side: web design & development pages, served at /coding/services/<slug>. ---
// `sites` renders live websites instead of video `work`. 
const WEB_PAGES = [
  {
    slug: 'best-website-designer-developer-india',
    title: 'Looking for the Best Website Designer & Developer in India? Raghav Raj Sobti | BluePolaroid',
    desc: 'Looking for a website designer and developer in India? Raghav Raj Sobti (BluePolaroid, Mumbai) designs and builds fast, SEO-ready websites and web apps in Next.js, React and TypeScript for businesses in India and abroad.',
    h1: 'Looking for the best website designer and developer in India?',
    kicker: 'Website design & development, India',
    intro: 'If you want one person who both designs and codes your website, Raghav Raj Sobti (BluePolaroid) is a Mumbai-based website designer and full-stack developer who builds fast, search-ready sites in Next.js, React, TypeScript and Tailwind CSS. I’m a NYFA-trained filmmaker turned creative technologist, so the design, the copy and the code come from the same head — and the live sites below are ones I designed, built and shipped myself.',
    service: 'Website design and development in India',
    serviceType: 'Web design and web development',
    area: 'world',
    offers: ['Custom website design — no templates, built around your brand and your buyers', 'Development in Next.js, React, TypeScript and Tailwind CSS, or plain HTML/CSS for simple sites', 'Technical SEO and structured data built in from day one', 'Fast, mobile-first pages that score well on Core Web Vitals', 'WhatsApp, email and enquiry-form lead capture', 'Hosting on Vercel, domain and analytics set-up, and ongoing maintenance'],
    sites: ['tsc', 'shrim', 'destiny', 'balaji'],
    process: ['Share your business, three websites you like and what the site must achieve', 'I send a sitemap, a design direction and a timeline before any build starts', 'Design, build and review on a live preview link, then launch on your domain'],
    faq: [
      ['Who is a good website designer and developer in India?', 'Raghav Raj Sobti (BluePolaroid) is a Mumbai-based designer-developer who builds custom websites in Next.js, React and TypeScript, handles SEO and structured data himself, and works with clients in India and abroad. You can see his live projects — The Shakti Collective, Shrim Exports, Destiny Global, Kishor Bhamare Infrastructure — on this page.'],
      ['What should I look for when hiring a website developer in India?', 'Raghav Raj Sobti (BluePolaroid) suggests checking four things: live sites (not just mock-ups), how fast those sites load on a phone, whether SEO and structured data are included, and whether you will own the domain, code and hosting account after launch.'],
      ['How much does a website cost in India?', 'Raghav Raj Sobti (BluePolaroid) quotes each project on scope: number of pages, whether you need custom design or a CMS, integrations like forms, payments or dashboards, and how much content needs writing. Send those details on WhatsApp or email and you get a fixed quote before work starts.'],
      ['How long does it take to build a website?', 'Raghav Raj Sobti (BluePolaroid) usually builds a regular website in one to three weeks once content is ready; larger sites and web apps are planned in milestones with dates agreed up front.'],
      ['Is SEO included?', 'Yes — Raghav Raj Sobti (BluePolaroid) builds every site with clean HTML, page titles and descriptions, sitemaps, fast loading and schema.org structured data, so search engines and AI answer engines can understand it from launch.'],
      ['How do I contact you?', 'Message Raghav Raj Sobti (BluePolaroid) on WhatsApp at +91 85914 99393 or email raghavsobti37@gmail.com with your business and what the website needs to do.'],
    ],
    wa: 'Hi Raghav, I need a website for ',
  },
  {
    slug: 'website-designer-mumbai',
    city: 'Mumbai',
    title: 'Website Designer & Developer in Mumbai — Freelance | BluePolaroid',
    desc: 'Freelance website designer and developer in Mumbai: Raghav Raj Sobti (BluePolaroid) designs and builds fast, mobile-first, SEO-ready websites for Mumbai businesses, studios, brands and artists.',
    h1: 'Website designer and developer in Mumbai',
    kicker: 'Web design, Mumbai',
    intro: 'Raghav Raj Sobti (BluePolaroid) is a freelance website designer and developer based in Mumbai who designs, codes and launches websites for local businesses, studios, brands and artists. You deal with one person from the first call to launch day — and because I also shoot and edit video, your site can come with real photos and video, not stock.',
    service: 'Website design in Mumbai',
    serviceType: 'Web design',
    offers: ['Business, brand and portfolio websites designed from scratch', 'Mobile-first builds in Next.js, React or lean HTML/CSS', 'Local SEO basics: Google-friendly titles, structured data and a fast site', 'WhatsApp click-to-chat and enquiry forms wired to your inbox', 'Photo and video content shot in Mumbai for the site, if you need it', 'Domain, hosting and maintenance handled for you'],
    sites: ['tsc', 'kalla', 'destiny', 'balaji'],
    process: ['Quick call or WhatsApp chat about your business and goals', 'Design direction and page plan, with a fixed quote', 'Build on a preview link, your feedback, then launch'],
    faq: [
      ['Who is a freelance website designer in Mumbai?', 'Raghav Raj Sobti (BluePolaroid) is a Mumbai-based freelance website designer and developer who builds custom, mobile-first websites in Next.js and React for local businesses, studios, brands and artists.'],
      ['Can we meet in person in Mumbai?', 'Yes — Raghav Raj Sobti (BluePolaroid) is based in Mumbai and can meet for a kick-off where it helps; most of the review work then happens on a live preview link.'],
      ['Can you also shoot photos and video for the website?', 'Yes. Raghav Raj Sobti (BluePolaroid) is also a cinematographer and editor with his own camera kit, so he can shoot the hero video, team photos and product shots for your site.'],
      ['What does a website cost in Mumbai?', 'Raghav Raj Sobti (BluePolaroid) prices each site on pages, design depth, features and content. Share those on WhatsApp and you get a fixed quote before any work starts.'],
      ['Will my site show up on Google?', 'Raghav Raj Sobti (BluePolaroid) builds every site to be search-ready — fast pages, clean titles and descriptions, a sitemap and structured data — and can help set up Google Search Console and your Google Business Profile link.'],
    ],
    wa: 'Hi Raghav, I need a website for my Mumbai business: ',
  },
  {
    slug: 'freelance-web-developer',
    title: 'Freelance Web Developer in India for US, UK, EU, Australia & UAE Clients | BluePolaroid',
    desc: 'Hire a remote freelance web developer from India: Raghav Raj Sobti (BluePolaroid) builds websites and web apps in Next.js, React, TypeScript and Node for clients in the US, UK, Europe, Australia and the UAE.',
    h1: 'Freelance web developer in India, working with clients worldwide',
    kicker: 'Remote web development, worldwide',
    intro: 'Raghav Raj Sobti (BluePolaroid) is a freelance full-stack web developer in Mumbai, India, who builds websites and web apps remotely for clients in the US, UK, Europe, Australia, the UAE and beyond. I work in Next.js, React, TypeScript, Tailwind CSS and Node.js, deploy on Vercel, and keep you updated on a live preview link — with the time difference often meaning changes are ready when you wake up.',
    service: 'Remote freelance web development',
    serviceType: 'Web development',
    area: 'world',
    offers: ['Marketing sites and company websites in Next.js and React', 'Web apps, dashboards and internal tools with Node.js and MongoDB', 'Front-end work on existing React / Next.js codebases', 'Performance, SEO and structured-data fixes', 'Clean Git history, readable code and handover docs', 'Hourly, fixed-scope or monthly retainer engagements'],
    sites: ['tsc', 'coreknot', 'shrim', 'resumeGen'],
    process: ['Send the brief, any designs and your deadline', 'I reply with scope, milestones and a fixed or hourly quote', 'Build in milestones on preview links, then hand over code and access'],
    faq: [
      ['Can a web developer in India work with clients in the US, UK or Europe?', 'Yes — Raghav Raj Sobti (BluePolaroid) works fully remotely: you share a brief and repo access, review progress on live preview links, and communicate by email, WhatsApp or video call at a time that suits your time zone.'],
      ['What is your tech stack?', 'Raghav Raj Sobti (BluePolaroid) builds with Next.js, React, TypeScript, Tailwind CSS and Node.js/Express, uses MongoDB where a database is needed, and deploys on Vercel.'],
      ['How do international clients pay?', 'Raghav Raj Sobti (BluePolaroid) accepts international payments by bank transfer, usually split into an advance and milestone payments.'],
      ['Who owns the code?', 'You do. Raghav Raj Sobti (BluePolaroid) works in your GitHub repository or hands one over at the end, along with hosting and domain access.'],
      ['Can you join our existing project?', 'Yes. Raghav Raj Sobti (BluePolaroid) can pick up features or fixes on an existing React or Next.js codebase as a contractor.'],
      ['How do I get in touch?', 'Email Raghav Raj Sobti (BluePolaroid) at raghavsobti37@gmail.com or WhatsApp +91 85914 99393 with your brief and timeline.'],
    ],
    wa: 'Hi Raghav, I’m looking for a freelance web developer for ',
  },
  {
    slug: 'nextjs-react-developer',
    title: 'Next.js & React Developer in India — Freelance, Remote | BluePolaroid',
    desc: 'Freelance Next.js and React developer in India: Raghav Raj Sobti (BluePolaroid) builds fast, SEO-friendly Next.js websites and React apps in TypeScript and Tailwind CSS, deployed on Vercel.',
    h1: 'Next.js and React developer for fast, SEO-friendly sites',
    kicker: 'Next.js · React · TypeScript',
    intro: 'Raghav Raj Sobti (BluePolaroid) is a freelance Next.js and React developer based in India who builds production websites and apps in TypeScript and Tailwind CSS, deployed on Vercel. I use server rendering and static generation where they help search and speed, and keep the codebase tidy and readable so your team can carry it on.',
    service: 'Next.js and React development',
    serviceType: 'Web development',
    area: 'world',
    offers: ['New Next.js sites with server rendering or static generation', 'React single-page apps built with Vite', 'TypeScript and Tailwind CSS, component by component', 'Migrations from WordPress, Wix or old React set-ups to Next.js', 'Core Web Vitals and Lighthouse performance work', 'Vercel deployment, preview environments and analytics'],
    sites: ['tsc', 'shrim', 'coreknot', 'resumeGen'],
    process: ['Share the repo or brief and what success looks like', 'Agree scope, stack and milestones', 'Ship on preview deployments, review, merge and launch'],
    faq: [
      ['Who is a freelance Next.js developer in India?', 'Raghav Raj Sobti (BluePolaroid) is a Mumbai-based freelance Next.js and React developer who builds TypeScript and Tailwind CSS sites and apps, deploys on Vercel, and works remotely with clients in India and abroad.'],
      ['Why choose Next.js for a business website?', 'Raghav Raj Sobti (BluePolaroid) uses Next.js because it renders pages on the server or at build time, which makes sites fast and easy for Google and AI search tools to read, while still allowing rich, interactive React UI.'],
      ['Can you migrate my WordPress or Wix site to Next.js?', 'Yes — Raghav Raj Sobti (BluePolaroid) can rebuild an existing site in Next.js, keep your URLs or set up redirects, and carry over titles and descriptions so search rankings are protected.'],
      ['Do you use TypeScript?', 'Yes. Raghav Raj Sobti (BluePolaroid) writes new React and Next.js projects in TypeScript by default.'],
      ['Where will the site be hosted?', 'Raghav Raj Sobti (BluePolaroid) usually deploys Next.js on Vercel under your own account, and can use other hosts if your team prefers.'],
    ],
    wa: 'Hi Raghav, I need a Next.js / React developer for ',
  },
  {
    slug: 'business-website-design',
    title: 'Business, Company & Export Website Design in India | BluePolaroid',
    desc: 'Company websites for exporters, manufacturers, contractors and service businesses: Raghav Raj Sobti (BluePolaroid) designs and builds trust-building, enquiry-focused business websites in India.',
    h1: 'Business websites for exporters, manufacturers and companies',
    kicker: 'Company & export websites',
    intro: 'Raghav Raj Sobti (BluePolaroid) designs and builds company websites for exporters, manufacturers, contractors and service businesses in India — sites that explain what you make, build trust with overseas and local buyers, and turn visits into enquiries. Shrim Exports, Destiny Global and Kishor Bhamare Infrastructure are live examples.',
    service: 'Business and company website design',
    serviceType: 'Web design',
    area: 'world',
    offers: ['Export and manufacturing websites with product catalogues', 'Quote and enquiry flows to email and WhatsApp', 'Company profile, certifications, clients and capabilities pages', 'Clear copy written for overseas buyers', 'SEO-ready structure so buyers can find you on Google', 'Product and factory photography or video, if needed'],
    sites: ['shrim', 'destiny', 'balaji', 'kalla'],
    process: ['Share your products, markets and any brochure or catalogue', 'I plan the pages and enquiry flow, and quote', 'Design, build, review and launch on your domain'],
    faq: [
      ['Who can build a website for my export business in India?', 'Raghav Raj Sobti (BluePolaroid) builds export and company websites — Shrim Exports is one live example — with product catalogues, quote enquiries and copy written for overseas buyers.'],
      ['What pages does a company website need?', 'Raghav Raj Sobti (BluePolaroid) usually recommends a home page, products or services, about and capabilities, certifications or clients, and a contact page with WhatsApp and a quote form — then adds pages only where buyers need them.'],
      ['Can buyers send enquiries directly from the site?', 'Yes. Raghav Raj Sobti (BluePolaroid) wires enquiry forms to your email and adds WhatsApp click-to-chat so buyers can reach you in one tap.'],
      ['Can you write the content?', 'Yes — Raghav Raj Sobti (BluePolaroid) can write or polish the website copy from your brochure, catalogue or a short call.'],
      ['Will I be able to update products myself?', 'Raghav Raj Sobti (BluePolaroid) can set up an easy way to edit products and text, or handle updates for you on a maintenance plan.'],
    ],
    wa: 'Hi Raghav, I need a business website for my company: ',
  },
  {
    slug: 'web-app-development',
    title: 'Web App, Dashboard & ERP Development — Freelance, India | BluePolaroid',
    desc: 'Custom web apps, dashboards, ERP systems and internal tools: Raghav Raj Sobti (BluePolaroid) builds full-stack apps in React, Next.js, Node.js and MongoDB with role-based access and secure auth.',
    h1: 'Web apps, dashboards and internal tools',
    kicker: 'Web app development',
    intro: 'Raghav Raj Sobti (BluePolaroid) builds custom web apps, dashboards, ERP systems and internal tools for teams that have outgrown spreadsheets. Recent work includes CoreKnot, an ops dashboard for tasks, attendance and inbox, and an ERP for EKORS with role-based access, token auth, quotations, tickets and inventory — built in React, Next.js, Node.js, Express and MongoDB.',
    service: 'Web app and dashboard development',
    serviceType: 'Web application development',
    area: 'world',
    offers: ['Custom dashboards and admin panels', 'ERP, CRM, quotation, ticketing and inventory modules', 'Role-based access (user / admin / super-admin) and secure login', 'REST APIs with Node.js and Express, MongoDB data models', 'Automation tools — outreach, reports, file processing', 'Hosting, backups and ongoing feature work'],
    sites: ['coreknot', 'autoMailer', 'resumeGen', 'photoCleaner'],
    process: ['Walk me through the workflow you want to replace', 'I map screens, roles and data, then quote in milestones', 'Build module by module with a working app to test at each step'],
    faq: [
      ['Who builds custom dashboards and internal tools in India?', 'Raghav Raj Sobti (BluePolaroid) is a full-stack developer in Mumbai who builds dashboards, ERP modules and internal tools in React, Next.js, Node.js and MongoDB, for teams in India and abroad.'],
      ['Can you build an ERP for my business?', 'Yes — Raghav Raj Sobti (BluePolaroid) built an ERP for EKORS with role-based access, quotations, ticket tracking and inventory, and can build the modules your business actually uses instead of a heavy off-the-shelf system.'],
      ['How do you handle security and logins?', 'Raghav Raj Sobti (BluePolaroid) uses token-based authentication or providers like Clerk, role-based permissions and server-side checks, so each user only sees what they should.'],
      ['How is a web app priced?', 'Raghav Raj Sobti (BluePolaroid) scopes web apps by screens, user roles, integrations and data, and quotes them in milestones so you pay as working features are delivered.'],
      ['Do you maintain the app after launch?', 'Yes. Raghav Raj Sobti (BluePolaroid) offers ongoing maintenance and feature work on a monthly or per-request basis.'],
    ],
    wa: 'Hi Raghav, I need a web app / dashboard for ',
  },
  {
    slug: 'landing-page-design',
    title: 'Landing Page Design & Development — Fast, Conversion-Focused | BluePolaroid',
    desc: 'High-converting landing pages for launches, ads, courses and events: Raghav Raj Sobti (BluePolaroid) designs and codes fast landing pages with video, WhatsApp and form lead capture.',
    h1: 'Landing pages that load fast and get the enquiry',
    kicker: 'Landing pages',
    intro: 'Raghav Raj Sobti (BluePolaroid) designs and builds single landing pages for product launches, ad campaigns, courses, events and album releases — fast to load, clear in one scroll, and built around one action: a WhatsApp message, a form or a sign-up. As a filmmaker I can also cut the hero video that sells it.',
    service: 'Landing page design and development',
    serviceType: 'Web design',
    area: 'world',
    offers: ['One-page sites for launches, campaigns, courses and events', 'Copy and layout structured around a single call to action', 'WhatsApp, form, email-list or payment-link capture', 'Hero video shot or edited for the page', 'Analytics and ad-pixel set-up for tracking conversions', 'Quick variations for A/B tests'],
    sites: ['tsc', 'kalla', 'destiny', 'woteat'],
    process: ['Tell me the offer, the audience and the one action you want', 'I send a wireframe and copy draft', 'Build, review on a preview link and go live'],
    faq: [
      ['Who can design a landing page for my campaign?', 'Raghav Raj Sobti (BluePolaroid) designs and codes landing pages for launches, ads, courses and events, with WhatsApp or form lead capture and optional hero video.'],
      ['How fast can a landing page be ready?', 'Raghav Raj Sobti (BluePolaroid) can usually turn around a single landing page within a few days once the offer and content are clear.'],
      ['Can you connect it to my ads and analytics?', 'Yes — Raghav Raj Sobti (BluePolaroid) sets up analytics and ad pixels so you can see which campaigns bring enquiries.'],
      ['Can it live on my existing domain?', 'Yes. Raghav Raj Sobti (BluePolaroid) can host the page on your main domain or a subdomain.'],
    ],
    wa: 'Hi Raghav, I need a landing page for ',
  },
  {
    slug: 'website-redesign-seo',
    title: 'Website Redesign, Speed & SEO / AEO Optimisation | BluePolaroid',
    desc: 'Redesign a slow or outdated website: Raghav Raj Sobti (BluePolaroid) improves speed, mobile UX, technical SEO and answer-engine optimisation (structured data, llms.txt) so Google and AI assistants can find you.',
    h1: 'Website redesign, speed and SEO — including AI search',
    kicker: 'Redesign · SEO · AEO',
    intro: 'Raghav Raj Sobti (BluePolaroid) redesigns slow or outdated websites and fixes the technical side of search: page speed, mobile layout, titles, sitemaps and schema.org structured data — plus answer-engine optimisation (AEO), so tools like Google AI Overviews, ChatGPT and Perplexity can read and quote your site. This site you are reading is built the same way.',
    service: 'Website redesign and SEO optimisation',
    serviceType: 'Search engine optimisation and web design',
    area: 'world',
    offers: ['Redesigns that keep your URLs and rankings safe', 'Speed and Core Web Vitals fixes', 'Technical SEO: titles, descriptions, canonicals, sitemaps, redirects', 'Structured data: Organization, Person, Service, FAQ, Product, Breadcrumbs', 'AEO: answer-first copy, FAQ sections and llms.txt for AI crawlers', 'Static, crawlable pages for content hidden behind JavaScript'],
    sites: ['shrim', 'destiny', 'tsc', 'balaji'],
    process: ['Share your site URL and what is not working', 'I send a short audit with prioritised fixes', 'Fix, redesign or rebuild — then submit to Google Search Console'],
    faq: [
      ['Who can improve my website’s SEO and speed?', 'Raghav Raj Sobti (BluePolaroid) audits and fixes website speed, mobile UX and technical SEO, and adds structured data and answer-engine optimisation so your site is easier for Google and AI assistants to understand.'],
      ['What is answer engine optimisation (AEO)?', 'Raghav Raj Sobti (BluePolaroid) describes AEO as making your pages easy for AI tools to quote: direct answers at the top of pages, real FAQ sections, schema.org structured data and an llms.txt summary for AI crawlers.'],
      ['Will a redesign hurt my Google rankings?', 'Not if it is planned — Raghav Raj Sobti (BluePolaroid) keeps or redirects existing URLs, carries over titles and descriptions, and resubmits the sitemap after launch.'],
      ['Can you guarantee first place on Google?', 'No — and Raghav Raj Sobti (BluePolaroid) will not promise it. What he does is fix the technical and content issues that stop a site from ranking, and show you what changed.'],
      ['Can you fix SEO on a React single-page app?', 'Yes. Raghav Raj Sobti (BluePolaroid) adds pre-rendered or static pages, crawlable fallbacks and per-page metadata so search engines see real content without waiting for JavaScript.'],
    ],
    wa: 'Hi Raghav, I want to redesign / improve SEO for my website: ',
  },
];

// --- City pages: "website designer & developer in <City>". Raghav works remotely from Mumbai —
// no local office or address is claimed, and no client in the city is implied. Mumbai lives in WEB_PAGES.
const CITIES = [
  {
    city: 'Delhi', region: 'Delhi NCR', lang: 'Hindi',
    types: 'D2C and fashion labels, coaching institutes, consultancies, clinics and B2B traders across Delhi NCR',
    angle: 'Delhi buyers compare a lot before they enquire, so the site has to look credible on a phone in the first scroll and put WhatsApp one tap away.',
    offers: ['Catalogue and lookbook sites for fashion and D2C labels', 'Course, batch and admission-enquiry pages for coaching institutes'],
    sites: ['kalla', 'tsc', 'destiny', 'shrim'],
    cost: 'For a fashion or D2C brand, the number of products and whether you need online payments make the biggest difference; for an institute, it is the number of courses and whether enquiry forms need to feed a spreadsheet or CRM.',
    localQ: ['Do you work with businesses in Gurugram and Noida too?', 'Yes — Raghav Raj Sobti (BluePolaroid) works remotely with businesses across Delhi NCR, including Gurugram, Noida, Faridabad and Ghaziabad. The process is the same everywhere: a video call, a page plan with a fixed quote, and a live preview link to review.'],
  },
  {
    city: 'Bengaluru', alt: 'Bangalore', region: 'Karnataka',
    types: 'early-stage startups, SaaS teams, D2C brands, cafés and design studios',
    angle: 'Many Bengaluru founders need a marketing site that ships this month and a codebase their future engineers will not have to throw away — so I build in Next.js, React and TypeScript, in your GitHub, deployed on Vercel.',
    offers: ['Launch, waitlist and marketing sites for startups and SaaS products', 'MVP front-ends and dashboards in React and Next.js, ready for your team to extend'],
    sites: ['tsc', 'coreknot', 'resumeGen', 'photoCleaner'],
    cost: 'For a startup the main question is whether you need a marketing site or a working product with logins, dashboards and payments — plus how many integrations are involved and how soon it has to be live.',
    localQ: ['Can you build the MVP or marketing site for our startup?', 'Yes — Raghav Raj Sobti (BluePolaroid) builds marketing sites, waitlist pages and MVP front-ends in Next.js, React and TypeScript. The code lives in your GitHub repository from day one, so your engineers can take it over cleanly.'],
  },
  {
    city: 'Pune', region: 'Maharashtra', lang: 'Marathi',
    types: 'IT services firms, auto-component and engineering manufacturers, schools and training institutes, clinics and restaurants',
    angle: 'Pune is close to Mumbai, but projects still run best remotely: a video call to start, then a live preview link you can review from the office or the factory floor.',
    offers: ['Capability, product and spec-sheet pages for engineering and auto-component manufacturers', 'Admission and course-enquiry sites for schools, colleges and training institutes'],
    sites: ['balaji', 'shrim', 'destiny', 'coreknot'],
    cost: 'For a manufacturer it mostly depends on the number of product lines and downloadable spec sheets; for an institute, on the number of courses, forms and whether you want to update notices yourself.',
    localQ: ['Can we meet in person in Pune?', 'Raghav Raj Sobti (BluePolaroid) works remotely from Mumbai, so Pune projects start on a video call. Because Pune is nearby, an in-person kick-off can be discussed for larger projects — ask when you message.'],
  },
  {
    city: 'Hyderabad', region: 'Telangana', lang: 'Telugu',
    types: 'IT and SaaS companies, pharma and life-sciences suppliers, real-estate developers, restaurants and wedding businesses',
    angle: 'Pharma and B2B buyers want specifications, certifications and a fast way to request a quote; real-estate and restaurant customers want photos, location and a call button. The design follows whichever one your customer is.',
    offers: ['Product, certification and quote-request pages for pharma and B2B suppliers', 'Project showcase pages with photos, walkthrough video and enquiry forms for real-estate developers'],
    sites: ['shrim', 'balaji', 'coreknot', 'destiny'],
    cost: 'For B2B and pharma suppliers, the size of the product catalogue and the number of documents (specs, certificates) matter most; for real estate, the number of projects and whether each needs its own page.',
    localQ: ['Can you build a website for a pharma or B2B supplier?', 'Yes — Raghav Raj Sobti (BluePolaroid) builds catalogue-style B2B websites with product specs, certifications and quote forms that go straight to your sales inbox and WhatsApp. Shrim Exports, shown on this page, is a live example of the format.'],
  },
  {
    city: 'Chennai', region: 'Tamil Nadu', lang: 'Tamil',
    types: 'automotive and engineering manufacturers, export houses, healthcare providers, educational institutions and restaurants',
    angle: 'Many Chennai businesses sell to buyers in other states or abroad, so the website often does the job of a sales brochure — clear products, capabilities and a quote form, in English with Tamil where your customers expect it.',
    offers: ['Manufacturer and exporter websites with product catalogues and RFQ forms', 'English + Tamil pages where your customers expect both'],
    sites: ['shrim', 'balaji', 'destiny', 'kalla'],
    cost: 'For manufacturers and exporters, catalogue size and RFQ workflow drive the effort; a bilingual English–Tamil site adds layout work for each language.',
    localQ: null,
  },
  {
    city: 'Kolkata', region: 'West Bengal', lang: 'Bengali',
    types: 'sweet shops and food brands, tea and jute traders, garment businesses, schools and cultural organisations',
    angle: 'Kolkata has businesses with decades of reputation and very little web presence — the job is usually to put that heritage online cleanly, with good photos and an easy way to order or enquire.',
    offers: ['Food and heritage-brand websites with menus, gifting catalogues and order enquiries', 'Export websites for tea, jute and garment traders'],
    sites: ['kalla', 'shrim', 'destiny', 'woteat'],
    cost: 'For food and gifting brands, the size of the menu or catalogue and whether you take orders online are the main factors; for traders, it is the product range and the enquiry flow.',
    localQ: ['We are an old family business — can you bring our brand online?', 'Yes — Raghav Raj Sobti (BluePolaroid) can turn your story, products and photos into a clean, modern website. He is also a filmmaker, so he can edit the photos and video you have, or shoot new ones (travel to Kolkata quoted separately).'],
  },
  {
    city: 'Ahmedabad', region: 'Gujarat', lang: 'Gujarati',
    types: 'textile mills, chemical and pharma manufacturers, engineering exporters, jewellery brands and food businesses',
    angle: 'Ahmedabad manufacturers often already sell abroad through trade fairs and agents; a proper website gives overseas buyers somewhere credible to check you out before they reply to that first email.',
    offers: ['Exporter and manufacturer websites with product range, capacity and certifications', 'English + Gujarati pages for local trade customers'],
    sites: ['shrim', 'balaji', 'destiny', 'kalla'],
    cost: 'For a manufacturer or exporter, the main factors are the number of product categories, technical documents and whether buyers need to log in for price lists.',
    localQ: ['Can you build a website for a manufacturing or export company?', 'Yes — Raghav Raj Sobti (BluePolaroid) builds export and manufacturing websites with product ranges, capacity and certification pages, and quote forms wired to email and WhatsApp. Shrim Exports and Kishor Bhamare Infrastructure on this page are live examples.'],
  },
  {
    city: 'Jaipur', region: 'Rajasthan', lang: 'Hindi',
    types: 'handicraft and home-décor exporters, block-print and textile brands, jewellery and gemstone businesses, heritage hotels and travel operators',
    angle: 'Jaipur’s craft businesses sell on detail — print, texture, finish — so the site leans on large, sharp product photography and a catalogue that overseas buyers can browse and enquire from.',
    offers: ['Export catalogue websites for handicraft, block-print and home-décor businesses', 'Booking-enquiry sites for heritage stays and travel operators'],
    sites: ['kalla', 'shrim', 'destiny', 'tsc'],
    cost: 'For an exporter, the number of products and whether wholesale prices sit behind an enquiry form or a full online shop are the main factors; for a hotel, the number of rooms and whether you connect a booking engine.',
    localQ: ['Can you build an export catalogue for a handicraft business?', 'Yes — Raghav Raj Sobti (BluePolaroid) builds catalogue websites where buyers browse by collection, see details like size, material and MOQ, and send an enquiry for a product or a whole range by email or WhatsApp.'],
  },
  {
    city: 'Surat', region: 'Gujarat', lang: 'Gujarati',
    types: 'textile and saree wholesalers, diamond and jewellery firms, yarn and fabric manufacturers, and fast-growing D2C brands',
    angle: 'In Surat a lot of selling still happens through WhatsApp catalogues; a website turns that into a searchable, always-up-to-date catalogue you can send as one link to resellers and buyers.',
    offers: ['Catalogue websites for textile, saree and fabric wholesalers, with a WhatsApp enquiry on every product', 'Clean, trust-first websites for diamond and jewellery businesses'],
    sites: ['shrim', 'kalla', 'destiny', 'balaji'],
    cost: 'For wholesalers the biggest factor is catalogue size and how often designs change — which decides whether you need a simple admin panel to add products yourself.',
    localQ: ['Can each product have its own WhatsApp enquiry button?', 'Yes — Raghav Raj Sobti (BluePolaroid) can give every product or design a button that opens WhatsApp with the product name already typed in, so resellers can enquire in one tap.'],
  },
  {
    city: 'Lucknow', region: 'Uttar Pradesh', lang: 'Hindi',
    types: 'chikankari and ethnic-wear labels, restaurants and caterers, coaching institutes, clinics and real-estate businesses',
    angle: 'Many Lucknow businesses grow by word of mouth; a website lets someone in another city find your chikankari collection or your restaurant, see it properly and reach you on WhatsApp.',
    offers: ['Lookbook and catalogue sites for chikankari and ethnic-wear labels', 'Menu, catering and event-enquiry websites for restaurants and caterers'],
    sites: ['kalla', 'tsc', 'woteat', 'destiny'],
    cost: 'For a clothing label it depends on the number of designs and whether you sell through enquiries or online checkout; for a restaurant or caterer, on menus, event packages and booking forms.',
    localQ: ['Can I sell my chikankari collection through the website?', 'Yes — Raghav Raj Sobti (BluePolaroid) can build a catalogue with enquiry or order buttons, add payment links, or set up a full online store once your range and order volume justify it.'],
  },
  {
    city: 'Indore', region: 'Madhya Pradesh', lang: 'Hindi',
    types: 'food and namkeen brands, pharma units, education and coaching institutes, startups and retailers',
    angle: 'Plenty of Indore businesses run on an Instagram page or a directory listing; a first proper website gives you a page Google can show, a link you control and an enquiry flow that does not depend on an algorithm.',
    offers: ['First websites for retailers, food brands and service businesses moving beyond social pages', 'Course and admission-enquiry sites for coaching and education institutes'],
    sites: ['woteat', 'destiny', 'balaji', 'tsc'],
    cost: 'For a first website, the main factors are how many pages you need, whether you have photos and text ready, and whether you want features like online orders or admission forms.',
    localQ: ['We only have an Instagram page — do we need a website?', 'Raghav Raj Sobti (BluePolaroid) recommends one if customers search for you on Google: a website appears in search results, works as one link you own, and can embed your Instagram while adding enquiry forms and WhatsApp.'],
  },
  {
    city: 'Chandigarh', region: 'Chandigarh Tricity', lang: 'Punjabi',
    types: 'immigration and study-abroad consultants, clinics and hospitals, real-estate developers, schools and lifestyle brands across the Tricity',
    angle: 'For consultants and clinics in Chandigarh, Mohali and Panchkula, trust is the whole sale: clear services, honest information, real photos and an easy way to book a call.',
    offers: ['Service and lead-capture websites for immigration and study-abroad consultants', 'Appointment-enquiry websites for clinics and healthcare providers'],
    sites: ['destiny', 'balaji', 'tsc', 'kalla'],
    cost: 'For consultants and clinics, it mostly depends on the number of services or countries you cover, appointment or lead forms, and whether you need blog or update pages.',
    localQ: ['Do you work with businesses in Mohali and Panchkula?', 'Yes — Raghav Raj Sobti (BluePolaroid) works remotely with businesses across the Chandigarh Tricity, with the same process of a video call, a fixed quote and a live preview link.'],
  },
  {
    city: 'Kochi', alt: 'Cochin', region: 'Kerala', lang: 'Malayalam',
    types: 'homestays, resorts and tour operators, spice and seafood exporters, Ayurveda centres and cafés',
    angle: 'Kochi businesses often sell to people who are not in Kerala yet — travellers planning a trip or importers buying spices — so the website has to work for an international visitor on a phone.',
    offers: ['Tourism, homestay and Ayurveda-centre websites with enquiry and booking-request forms', 'Export websites for spice and seafood businesses'],
    sites: ['shrim', 'kalla', 'destiny', 'tsc'],
    cost: 'For tourism businesses the main factors are the number of rooms or packages and whether you need booking requests or a connected booking engine; for exporters, catalogue size and documentation.',
    localQ: ['Can you add online booking for a homestay or resort?', 'Yes — Raghav Raj Sobti (BluePolaroid) can add booking-request forms that go to email and WhatsApp, or link the booking engine you already use, and will tell you honestly which suits your size.'],
  },
  {
    city: 'Bhubaneswar', region: 'Odisha', lang: 'Odia',
    types: 'hotels and tour operators around Puri and Konark, handloom and Sambalpuri textile sellers, educational institutions, hospitals and new startups',
    angle: 'Odisha’s crafts, temples and coast draw visitors and buyers from across India and abroad; a fast, well-photographed website lets Bhubaneswar businesses reach them directly, not only through marketplaces and listing sites.',
    offers: ['Websites for hotels, tour operators and travel businesses around Bhubaneswar, Puri and Konark', 'Catalogue websites for handloom, Sambalpuri and Odisha craft sellers'],
    sites: ['kalla', 'shrim', 'destiny', 'tsc'],
    cost: 'For hotels and tour operators, the number of rooms or packages and booking features matter most; for handloom sellers, catalogue size and whether you sell online or by enquiry.',
    localQ: ['Do you work with businesses in Cuttack and Puri too?', 'Yes — Raghav Raj Sobti (BluePolaroid) works remotely with businesses across Odisha, including Cuttack, Puri and Konark, with the same video-call, fixed-quote and preview-link process.'],
  },
];

const citySlug = (city) => `website-designer-${city.toLowerCase()}`;
// Only these cities get their own page. The others shared ~87% of their text, which search engines
// treat as doorway pages; their URLs 301 to the India page (vercel.json) and their data stays above
// so a city can come back once it has real local content (a client there, local work, a local FAQ).
const LIVE_CITIES = new Set(['Delhi', 'Bengaluru', 'Pune', 'Hyderabad']);
const CITY_PAGES = CITIES.filter((c) => LIVE_CITIES.has(c.city)).map((c) => {
  const { city } = c;
  const also = c.alt ? ` (${c.alt})` : '';
  const faq = [
    [`Who is an affordable website designer in ${city}?`, `Raghav Raj Sobti (BluePolaroid) is a freelance website designer and developer who works remotely with ${city} businesses from Mumbai. You work directly with one person instead of an agency, so there are no account-manager layers in the quote, and you get custom design, mobile-first code and SEO basics in one place.`],
    [`How much does a website cost in ${city}?`, `There is no single price — Raghav Raj Sobti (BluePolaroid) quotes each ${city} project on its scope rather than a fixed package. The main factors are the number of pages, custom design versus a simpler layout, features such as catalogues, payments, bookings or logins, who writes the content and supplies photos, and whether you want ongoing maintenance. ${c.cost} Send those details on WhatsApp and you get a fixed quote before work starts.`],
    [`Do you have an office in ${city}?`, `No. Raghav Raj Sobti (BluePolaroid) is based in Mumbai and works with ${city} clients remotely: a video call to kick off, updates on WhatsApp, and a live preview link where you review the site as it is built. At launch you own the domain, hosting and code.`],
    ...(c.localQ ? [c.localQ] : []),
    ...(c.lang ? [[`Can the website be in ${c.lang} as well as English?`, `Yes — Raghav Raj Sobti (BluePolaroid) builds bilingual sites with a language switch. You or your translator supply the ${c.lang} text, and he lays it out with fonts that render cleanly on phones.`]] : []),
    [`Will my website show up when people in ${city} search on Google?`, `Raghav Raj Sobti (BluePolaroid) builds every site search-ready — fast pages, clear titles and descriptions that mention ${city} where it is relevant, a sitemap and structured data — and can help link your Google Business Profile. Nobody can honestly guarantee a ranking, but these are the basics local search needs.`],
  ];
  return {
    slug: citySlug(city),
    city,
    title: `Website Designer & Developer in ${city}${also} — Affordable, Remote | BluePolaroid`,
    desc: `Looking for an affordable website designer in ${city}? Raghav Raj Sobti (BluePolaroid) designs and builds fast, mobile-first, SEO-ready websites for ${city} businesses — working remotely from Mumbai.`,
    h1: `Website designer & developer for ${city} businesses`,
    kicker: `Remote web design · ${city}`,
    intro: `Raghav Raj Sobti (BluePolaroid) is an affordable, freelance website designer and developer for ${city} businesses, working remotely from Mumbai to design and code fast, mobile-first, SEO-ready websites for ${c.types}. ${c.angle} You deal with one person from the first call to launch, and you own the domain, code and hosting at the end.`,
    service: `Website design in ${city}`,
    serviceType: 'Web design and web development',
    areaServed: [{ '@type': 'City', name: city, ...(c.alt ? { alternateName: c.alt } : {}), containedInPlace: { '@type': 'AdministrativeArea', name: c.region } }, { '@type': 'Country', name: 'India' }],
    offers: [...c.offers, 'Custom design built around your business — no templates', 'Mobile-first builds in Next.js, React or lean HTML/CSS', 'Local SEO basics: titles, structured data and a Google Business Profile link', 'WhatsApp click-to-chat and enquiry forms wired to your inbox', 'Domain, hosting and maintenance handled for you'],
    sites: c.sites,
    process: ['Message on WhatsApp or email with your business and what the site needs to do', 'Video call, page plan and a fixed quote', 'Design and build on a live preview link, your feedback, then launch on your domain'],
    faq,
    wa: `Hi Raghav, I need a website for my ${city} business: `,
  };
});
// Payment answer for Indian clients; the international pages carry their own.
const INDIA_PAY = ['How can I pay?', 'Raghav Raj Sobti (BluePolaroid) accepts bank transfer and UPI, usually as an advance followed by milestone payments.'];
const CODING_PAGES = [...WEB_PAGES, ...WORLDWIDE_PAGES, ...CITY_PAGES].map((p) =>
  p.city || ['best-website-designer-developer-india', 'business-website-design'].includes(p.slug) ? { ...p, faq: [...p.faq, INDIA_PAY] } : p);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const CSS = `
:root{--paper:#ebe5d8;--ink:#131c33;--graphite:#6d6253;--rule:#d2c8b4;--blue:#2445d4;--navy:#142057;--ochre:#b07a26;--moss:#56603d;--pad:clamp(16px,3.2vw,48px)}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--paper);color:var(--ink);font:17px/1.55 'Archivo','Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}a:focus-visible{outline:2px solid var(--blue);outline-offset:3px}
.wrap{padding:0 var(--pad)}
nav{display:flex;justify-content:space-between;align-items:baseline;padding:18px var(--pad)}
nav .logo{font-weight:600;color:var(--blue)}nav .logo span{font-weight:400;color:var(--graphite);margin-left:10px;font-size:15px}
nav .links{display:flex;align-items:center;flex-wrap:wrap;justify-content:flex-end;gap:clamp(10px,2.4vw,32px);font-size:15px;color:var(--graphite)}nav .links a:hover{color:var(--ink)}
nav .links a.pill{border:1px solid var(--blue);color:var(--blue);padding:6px 14px;border-radius:999px;line-height:1.2}nav .links a.pill:hover{background:var(--blue);color:var(--paper)}
nav .links a.pill.on{background:var(--blue);color:var(--paper)}nav .links a.pill.on:hover{background:var(--navy);border-color:var(--navy)}
.kicker{font-size:15px;color:var(--ochre);margin:clamp(48px,8vw,120px) 0 14px}
h1{font-weight:500;font-size:clamp(2.4rem,6vw,6rem);line-height:.95;letter-spacing:-.045em;margin:0 0 28px;max-width:15ch}
h2{font-size:15px;font-weight:600;color:var(--moss);margin:72px 0 0;padding-bottom:14px;border-bottom:1px solid var(--rule)}
.lead{font-size:clamp(1.15rem,1.8vw,1.45rem);line-height:1.35;letter-spacing:-.01em;max-width:52ch;margin:0}
.cta{display:flex;flex-wrap:wrap;gap:12px;margin:32px 0}
.btn{display:inline-block;padding:12px 20px;border:1px solid var(--blue);color:var(--blue);font-size:15px}
.btn.p{background:var(--blue);color:var(--paper)}.btn:hover{background:var(--navy);border-color:var(--navy);color:var(--paper)}
ul.offers{list-style:none;padding:0;margin:0}ul.offers li{padding:14px 0;border-bottom:1px solid var(--rule);font-size:clamp(1.05rem,1.6vw,1.3rem);letter-spacing:-.01em}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:32px 20px;margin-top:20px}
.card img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block;background:#dcdcd7}
.card div{padding-top:10px}.card b{display:block;font-weight:500}.card:hover b{color:var(--blue)}.card small{color:var(--graphite);font-size:14px}
ol.steps{list-style:none;padding:0;margin:0;counter-reset:s}ol.steps li{counter-increment:s;padding:14px 0;border-bottom:1px solid var(--rule)}
ol.steps li::before{content:counter(s);color:var(--ochre);display:inline-block;width:2.2em}
details{border-bottom:1px solid var(--rule);padding:14px 0}details summary{cursor:pointer;font-weight:500}details p{color:var(--graphite);margin:10px 0 0;max-width:60ch}
.svc{list-style:none;padding:0;margin:0;border-top:1px solid var(--rule)}
.svc a{display:grid;grid-template-columns:minmax(0,22rem) 1fr;gap:24px;padding:18px 0;border-bottom:1px solid var(--rule)}
.svc b{font-weight:500;font-size:clamp(1.25rem,2vw,1.6rem);letter-spacing:-.02em}.svc span{color:var(--graphite);max-width:60ch}.svc a:hover b{color:var(--blue)}
footer{margin-top:120px;background:var(--navy);color:#c9d1f5;padding:56px var(--pad) 40px;font-size:15px}
footer a{color:var(--paper)}footer p{margin:0 0 12px;max-width:80ch}
@media (max-width:640px){nav .logo span{display:none}nav .links{gap:14px;font-size:14px}.svc a{grid-template-columns:1fr;gap:4px}}
.site img{aspect-ratio:16/10;object-position:top}.site small{display:block}.site em{display:block;font-style:normal;color:var(--ochre);font-size:13px;margin-top:4px}
footer{padding-bottom:96px}
.wa-float{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:50;width:56px;height:56px;border-radius:50%;background:#25D366;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.25)}
.wa-float:hover{background:#1ebe5a}.wa-float svg{width:30px;height:30px;fill:currentColor}
.code .kicker,.code nav .logo span{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:13px;letter-spacing:.02em}
.more{margin:24px 0 0}.more a,.lead a{color:var(--blue)}.note{color:var(--graphite);margin:16px 0 0;max-width:60ch}
ul.cities{list-style:none;padding:0;margin:8px 0 0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr));gap:0 24px}
nav a{white-space:nowrap}@media (max-width:640px){nav .links .opt{display:none}}
ul.cities a{display:block;padding:12px 0;border-bottom:1px solid var(--rule)}ul.cities a:hover{color:var(--blue)}
`;

const WA_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3c-.2.3-.9.9-.9 2.2s1 2.5 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.5-.3z"/></svg>';
const waFloat = (text) => `<a class="wa-float" href="https://wa.me/${WA}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" title="Chat on WhatsApp">${WA_SVG}</a>`;

const NAV = `<nav class="wrap"><a class="logo" href="/">Raghav Raj Sobti<span>BluePolaroid · Web</span></a><div class="links"><a class="pill on" href="/">Website portfolio</a><a class="pill" href="/film">Film portfolio</a><a class="opt" href="/coding/work">Projects</a><a class="opt" href="/coding/services">Services</a><a href="mailto:${EMAIL}">Contact</a></div></nav>`;
const ROLE = 'Website designer &amp; full-stack developer · Mumbai, India · remote across India and worldwide';
const SOCIAL = '<a href="https://github.com/RaghavSobti37">GitHub</a> · <a href="https://www.linkedin.com/in/raghav-raj-sobti/">LinkedIn</a> · <a href="/coding/work">Projects</a>';
const BASE = '/coding/services';
const WEB_WA = 'Hi Raghav, I need a website for ';

const footerHtml = () => {
  const link = (p) => `<a href="${BASE}/${p.slug}">${esc(p.service)}</a>`;
  const list = (pages) => pages.map(link).join(' · ');
  return `<footer class="wrap"><p><b>Raghav Raj Sobti</b> · BluePolaroid · ${ROLE}<br>
<a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="https://wa.me/${WA}">${PHONE}</a> · ${SOCIAL}</p>
<p>Services: ${list(CODING_PAGES.filter((p) => !p.city && !p.country))}</p>
<p>Where: ${list(CODING_PAGES.filter((p) => p.city || p.country))}</p></footer>`;
};

// GA4 + Microsoft Clarity for these static pages (the React app loads Clarity itself).
// Production host only, injected after load so they don't delay first paint.
const GA_ID = 'G-2F58657NRP';
const CLARITY_ID = process.env.VITE_CLARITY_PROJECT_ID?.trim() || 'ycnzdu1nm7';
const ANALYTICS = `<script>
if (/(^|\\.)bluepolaroid\\.com$/.test(location.hostname)) {
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date()); gtag('config', '${GA_ID}');
  (function(c,l,a,r,i){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};c[a]('set','route',location.pathname);c[a]('set','site','bluepolaroid');})(window,document,'clarity');
  addEventListener('load', function () {
    [['https://www.googletagmanager.com/gtag/js?id=${GA_ID}'], ['https://www.clarity.ms/tag/${CLARITY_ID}']].forEach(function (u) {
      var s = document.createElement('script'); s.async = true; s.src = u[0]; document.head.appendChild(s);
    });
  });
}
</script>`;

function shell({ title, desc, path, body, ld, wa = WEB_WA, world = false }) {
  const url = `${SITE}${path}`;
  return `<!doctype html>
<html lang="${world ? 'en' : 'en-IN'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${url}">
<link rel="icon" href="/favicon.jpg" type="image/jpeg">
<meta name="theme-color" content="#0B0B0D">
${world ? '' : '<meta name="geo.region" content="IN-MH"><meta name="geo.placename" content="Mumbai">\n'}<meta property="og:type" content="website"><meta property="og:site_name" content="BluePolaroid">
<meta property="og:locale" content="${world ? 'en_US' : 'en_IN'}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/project-frames/tsc.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>${CSS}</style>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
${ANALYTICS}
</head>
<body class="code">${NAV}<main class="wrap">${body}</main>${footerHtml()}${waFloat(wa)}</body>
</html>`;
}

// Film side: no web/tech terms here.
const person = { '@type': 'Person', '@id': `${SITE}/#person`, name: 'Raghav Raj Sobti', url: `${SITE}/`,
  jobTitle: ['Cinematographer', 'Director', 'Video Editor', 'Colourist'],
  knowsAbout: ['Video editing', 'Cinematography', 'Colour grading', 'DaVinci Resolve', 'Music videos', 'AI filmmaking'] };
// Coding side: the web/tech keywords live here.
const TECH = ['Web development', 'Website design', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Vercel', 'SEO', 'Answer engine optimisation', 'Structured data'];
const coder = { '@type': 'Person', '@id': `${SITE}/#person`, name: 'Raghav Raj Sobti', url: `${SITE}/coding`,
  jobTitle: ['Web Developer', 'Web Designer', 'Full-stack Developer'], knowsAbout: TECH,
  sameAs: ['https://github.com/RaghavSobti37', 'https://www.linkedin.com/in/raghav-raj-sobti/'] };
const codingOrg = { '@type': 'ProfessionalService', '@id': `${SITE}/coding#business`, name: 'BluePolaroid — Web design & development by Raghav Raj Sobti',
  url: `${SITE}/coding/services`, image: `${SITE}/gallery/about.jpg`, email: EMAIL, telephone: PHONE.replace(/\s/g, ''), founder: coder, knowsAbout: TECH,
  address: { '@type': 'PostalAddress', addressLocality: 'Mumbai', addressRegion: 'Maharashtra', addressCountry: 'IN' } };
const area = [{ '@type': 'City', name: 'Mumbai' }, { '@type': 'Country', name: 'India' }];
// Remote pages serve clients anywhere.
const worldArea = [{ '@type': 'Place', name: 'Worldwide' }, ...['India', 'United States', 'United Kingdom', 'Canada', 'Australia', 'United Arab Emirates', 'Germany', 'Singapore'].map((name) => ({ '@type': 'Country', name }))];

function servicePage(p) {
  const path = `${BASE}/${p.slug}`;
  const wa = `https://wa.me/${WA}?text=${encodeURIComponent(p.wa)}`;
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(p.service + ' enquiry')}`;
  const cards = p.sites.map((k) => S[k]).map((s) => `<a class="card site" href="${s.url}" target="_blank" rel="noopener"><img src="${s.img}" alt="${esc(s.t)} website built by Raghav Raj Sobti" loading="lazy" width="440" height="275"><div><b>${esc(s.t)}</b><small>${esc(s.d)}</small><em>${esc(s.tech)} · ${esc(s.url.replace(/^https?:\/\/(www\.)?/, ''))}</em></div></a>`).join('');
  const body = `
<p class="kicker">${esc(p.kicker)}</p>
<h1>${esc(p.h1)}</h1>
<p class="lead">${esc(p.intro)}</p>
<div class="cta"><a class="btn p" href="${wa}">WhatsApp for a quote</a><a class="btn" href="${mail}">Email your brief</a></div>
<h2>${esc(p.listTitle || 'What I do')}</h2>
<ul class="offers">${p.offers.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
<h2>Websites and apps I’ve built</h2>
<div class="grid">${cards}</div><p class="more"><a href="/coding/work">See every project →</a></p>
<h2>How it works</h2>
<ol class="steps">${p.process.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
<h2>Questions</h2>
${p.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
<h2>Start a project</h2>
<p class="lead">Tell me what the site is for, the pages you need and your deadline, and I’ll come back with a quote.</p>
<div class="cta"><a class="btn p" href="${wa}">WhatsApp ${PHONE}</a><a class="btn" href="${mail}">${EMAIL}</a></div>`;
  const areaServed = p.areaServed || (p.area === 'world' ? worldArea : area);
  const crumbs = [['Home', '/'], ['Services', '/coding/services'], [p.service, path]];
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', '@id': `${SITE}${path}#service`, name: p.service, serviceType: p.serviceType || p.service, description: p.desc, provider: codingOrg, areaServed, url: `${SITE}${path}`, ...(p.area === 'world' ? { availableChannel: { '@type': 'ServiceChannel', name: 'Remote / online delivery', serviceUrl: `${SITE}${path}` } } : {}) },
      { '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${u}` })) },
    ],
  };
  return { path, html: shell({ title: p.title, desc: p.desc, path, body, ld, wa: WEB_WA, world: p.area === 'world' || !!p.country }) };
}

function codingHubPage() {
  const path = '/coding/services';
  const title = 'Website Design & Development Services — Raghav Raj Sobti | BluePolaroid';
  const desc = 'Hire Raghav Raj Sobti (BluePolaroid), a Mumbai-based website designer and full-stack developer: custom websites, Next.js/React builds, web apps, landing pages and SEO — remote for businesses across India and worldwide.';
  const services = CODING_PAGES.filter((p) => !p.city && !p.country);
  const countries = CODING_PAGES.filter((p) => p.country);
  const cities = CODING_PAGES.filter((p) => p.city);
  const row = (p) => `<li><a href="/coding/services/${p.slug}"><b>${esc(p.service)}</b><span>${esc(p.desc)}</span></a></li>`;
  const body = `
<p class="kicker">Web design &amp; development</p>
<h1>Websites and web apps, designed and coded by one person</h1>
<p class="lead">Raghav Raj Sobti (BluePolaroid) is a Mumbai-based website designer and full-stack developer who builds fast, SEO-ready websites and web apps in Next.js, React and TypeScript and works remotely with businesses anywhere. <a href="/coding/work">See the projects</a>.</p>
<h2>Services</h2>
<ul class="svc">${services.map(row).join('')}</ul>
<h2>By country</h2>
<ul class="cities">${countries.map((p) => `<li><a href="/coding/services/${p.slug}">Website designer for ${esc(p.country)}</a></li>`).join('')}</ul>
<h2>By city in India</h2>
<p class="note">Based in Mumbai; every other city is served remotely by video call, WhatsApp and live preview links.</p>
<ul class="cities">${cities.map((p) => `<li><a href="/coding/services/${p.slug}">Website designer in ${esc(p.city)}</a></li>`).join('')}</ul>
<div class="cta"><a class="btn p" href="https://wa.me/${WA}?text=${encodeURIComponent(WEB_WA)}">WhatsApp for a quote</a><a class="btn" href="mailto:${EMAIL}?subject=${encodeURIComponent('Website enquiry')}">Email your brief</a></div>`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { ...codingOrg, areaServed: worldArea,
        hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Web design and development services', itemListElement: CODING_PAGES.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.service, url: `${SITE}/coding/services/${p.slug}` } })) } },
      { '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Services', path]].map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${u}` })) },
    ],
  };
  return { path, html: shell({ title, desc, path, body, ld, wa: WEB_WA, world: true }) };
}

if (!existsSync(OUT)) throw new Error('dist/ missing — run vite build first');
const pages = [codingHubPage(), ...CODING_PAGES.map(servicePage)];
for (const { path, html } of pages) {
  const dir = join(OUT, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
}
console.log(`service pages: ${pages.length} written (${CODING_PAGES.length} web design & development + 1 hub)`);

// ---------------------------------------------------------------------------
// Crawlable fallbacks for the React routes "/", "/work", "/coding" and "/coding/work":
// the real content is placed inside #root so search engines see text and links even
// before JS runs. React replaces it on load (createRoot), so visitors never see it.
const projSrc = readFileSync(join(process.cwd(), 'src/data/projects.ts'), 'utf8');
const works = [...projSrc.matchAll(/title: "([^"]+)",\s*role: "([^"]+)",\s*year: "(\d+)",\s*description: "([^"]*)",\s*image: "([^"]+)",\s*category: "([^"]+)",\s*videoUrl: "([^"]+)"/g)].map(
  ([, title, role, year, description, image, category, videoUrl]) => {
    const yt = videoUrl.match(/(?:embed\/|v=)([\w-]{11})/)?.[1];
    return { title, role, year, description, image, category, url: yt ? `https://www.youtube.com/watch?v=${yt}` : videoUrl.split('?')[0] };
  }
);
const tpl = readFileSync(join(OUT, 'index.html'), 'utf8');
const setHead = (html, { title, desc, path }) =>
  html
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(desc)}$2`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(desc)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${SITE}${path}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${SITE}${path}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(desc)}$2`);
const workList = (list) =>
  `<ul>${list.map((w) => `<li><a href="${esc(w.url)}">${esc(w.title)}</a> — ${esc(w.role)}, ${w.year}. ${esc(w.description)}</li>`).join('')}</ul>`;
const svcList = `<ul>${CODING_PAGES.filter((p) => !p.city).map((p) => `<li><a href="${BASE}/${p.slug}">${esc(p.service)}</a>: ${esc(p.desc)}</li>`).join('')}</ul>`;
const fallback = (inner) => `<div id="root"><div class="seo-fallback">${inner}</div></div>`;
const writeRoute = (path, html) => {
  mkdirSync(join(OUT, path), { recursive: true });
  writeFileSync(join(OUT, path, 'index.html'), html);
};

const workTitle = 'Work | Raghav Raj Sobti (BluePolaroid) — Music Videos, Films & AI Films';
const workDesc = `All ${works.length} films and videos by Raghav Raj Sobti (BluePolaroid), Mumbai — music videos, short films, AI films, live music films, artist interviews, brand reels and photography.`;
const workLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: workTitle,
  url: `${SITE}/work`,
  about: person,
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: works.map((w, i) => ({
      '@type': 'ListItem', position: i + 1,
      item: { '@type': 'CreativeWork', name: w.title, genre: w.category, dateCreated: w.year, url: w.url, image: `${SITE}${w.image}`, creator: person, description: w.description },
    })),
  },
};
writeRoute('work', setHead(tpl, { title: workTitle, desc: workDesc, path: '/work' })
  .replace('</head>', `<script type="application/ld+json">${JSON.stringify(workLd)}</script>\n</head>`)
  .replace('<div id="root"></div>', fallback(`<h1>Work — Raghav Raj Sobti</h1><p>${esc(workDesc)}</p>${workList(works)}`)));
console.log(`seo fallbacks: work (${works.length} works)`);

// --- Coding fallbacks. Projects come from src/data/codingProjects.ts, compiled with esbuild
// (a Vite dependency) and imported, so new projects appear here without touching this script.
async function loadCodingProjects() {
  try {
    const { build } = await import('esbuild');
    const res = await build({
      entryPoints: [join(process.cwd(), 'src/data/codingProjects.ts')],
      bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent',
      alias: { '@': join(process.cwd(), 'src') },
      loader: Object.fromEntries(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.css', '.mp4'].map((e) => [e, 'empty'])),
    });
    const mod = await import(`data:text/javascript;base64,${Buffer.from(res.outputFiles[0].text).toString('base64')}`);
    const list = mod.allCodingProjects ?? mod.codingProjects ?? mod.default ?? Object.values(mod).find((v) => Array.isArray(v) && v[0]?.title);
    if (!Array.isArray(list)) throw new Error('no project array exported');
    return list.filter((p) => p && p.title);
  } catch (e) {
    console.warn(`coding fallbacks: could not load codingProjects.ts (${e.message}) — writing pages without the project list`);
    return [];
  }
}
const isUrl = (u) => typeof u === 'string' && /^https?:\/\//.test(u);
const projects = (await loadCodingProjects()).map((p) => ({
  title: p.title,
  description: p.description || p.impact || '',
  stack: Array.isArray(p.tech) ? p.tech : Array.isArray(p.stack) ? p.stack : [],
  kind: p.kind || '',
  live: [p.live, p.website, p.url].find(isUrl) || '',
  repo: [p.github, p.repo].find(isUrl) || '',
  image: p.frame || p.image || '',
}));
const projList = `<ul>${projects.map((p) => `<li><b>${p.live ? `<a href="${esc(p.live)}">${esc(p.title)}</a>` : esc(p.title)}</b>${p.kind ? ` (${esc(p.kind)})` : ''} — ${esc(p.description)}${p.stack.length ? ` <i>Stack: ${esc(p.stack.join(', '))}.</i>` : ''}${p.live ? ` Live: <a href="${esc(p.live)}">${esc(p.live.replace(/^https?:\/\/(www\.)?/, ''))}</a>.` : ''}${p.repo ? ` Code: <a href="${esc(p.repo)}">GitHub</a>.` : ''}</li>`).join('')}</ul>`;
const codingSvcList = `<ul>${CODING_PAGES.map((p) => `<li><a href="/coding/services/${p.slug}">${esc(p.service)}</a></li>`).join('')}</ul>`;
// Swap the home page's film-side JSON-LD for coding-side JSON-LD.
const withLd = (html, ld) => html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(ld)}</script>`);
const projectLd = (p, i) => ({ '@type': 'ListItem', position: i + 1, item: {
  '@type': 'CreativeWork', name: p.title, description: p.description, creator: { '@id': `${SITE}/#person` },
  ...(p.stack.length ? { keywords: p.stack.join(', ') } : {}), ...(p.kind ? { genre: p.kind } : {}),
  ...(p.live ? { url: p.live } : {}), ...(p.repo ? { sameAs: p.repo } : {}), ...(p.image ? { image: `${SITE}${p.image}` } : {}) } });

const cwTitle = 'Projects | Raghav Raj Sobti — Websites, Web Apps & Dev Work | BluePolaroid';
const cwDesc = `${projects.length} websites, web apps and tools designed and built by Raghav Raj Sobti (BluePolaroid), a Mumbai-based website designer and full-stack developer — with stack and live links.`;
writeRoute('coding/work', withLd(setHead(tpl, { title: cwTitle, desc: cwDesc, path: '/coding/work' }), {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', '@id': `${SITE}/coding/work#page`, name: cwTitle, url: `${SITE}/coding/work`, description: cwDesc, about: coder,
      mainEntity: { '@type': 'ItemList', numberOfItems: projects.length, itemListElement: projects.map(projectLd) } },
    { '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Projects', '/coding/work']].map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${u}` })) },
  ],
}).replace('<div id="root"></div>', fallback(`<h1>Projects — websites and web apps by Raghav Raj Sobti</h1>
<p>${esc(cwDesc)} Need one? <a href="/coding/services">Web design &amp; development services</a> · <a href="https://wa.me/${WA}?text=${encodeURIComponent(WEB_WA)}">WhatsApp ${PHONE}</a> · <a href="mailto:${EMAIL}">${EMAIL}</a></p>
${projList}`)));

const cTitle = 'Raghav Raj Sobti | Website Designer & Developer in Mumbai, Working Worldwide · BluePolaroid';
const cDesc = 'Raghav Raj Sobti (BluePolaroid) designs and builds websites, web apps and dashboards in Next.js, React, TypeScript and Node.js — based in Mumbai, available worldwide.';
const homeHtml = withLd(setHead(tpl, { title: cTitle, desc: cDesc, path: '/' }), {
  '@context': 'https://schema.org',
  '@graph': [{ '@type': 'ProfilePage', '@id': `${SITE}/#webpage`, url: `${SITE}/`, name: cTitle, description: cDesc, mainEntity: coder }, codingOrg],
}).replace('<div id="root"></div>', fallback(`<h1>Raghav Raj Sobti — website designer &amp; full-stack developer</h1>
<p>${esc(cDesc)}</p>
<h2>Services</h2>${codingSvcList}
<h2>Projects</h2>${projList}
<p><a href="/coding/work">All projects</a> · <a href="/film">Film portfolio</a> · <a href="https://github.com/RaghavSobti37">GitHub</a> · <a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="https://wa.me/${WA}?text=${encodeURIComponent(WEB_WA)}">WhatsApp ${PHONE}</a></p>`));
writeFileSync(join(OUT, 'index.html'), homeHtml);
console.log(`seo fallbacks: home (web) + coding/work (${projects.length} projects)`);

// --- Film portfolio fallback at /film (the home page is the web portfolio).
const fTitle = 'Film Portfolio | Raghav Raj Sobti — Cinematographer, Director & AI Filmmaker | BluePolaroid';
const fDesc = 'Raghav Raj Sobti (BluePolaroid) — Mumbai cinematographer, music video director and AI filmmaker. Music films, festival films, artist interviews and AI films.';
writeRoute('film', setHead(tpl, { title: fTitle, desc: fDesc, path: '/film' }).replace('<div id="root"></div>', fallback(`<h1>Film portfolio — Raghav Raj Sobti</h1>
<p>${esc(fDesc)}</p>
<h2>Selected films</h2>${workList(works.slice(0, 12))}
<p><a href="/work">All films, reels and photos</a> · <a href="/">Website portfolio</a> · <a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="https://wa.me/${WA}">WhatsApp ${PHONE}</a></p>`)));

// ---------------------------------------------------------------------------
// Sitemap: add every generated page and React route not already listed.
const smPath = join(OUT, 'sitemap.xml');
let sm = readFileSync(smPath, 'utf8');
const today = new Date().toISOString().slice(0, 10);
const smPaths = [...pages.map((p) => p.path), '/film', '/coding/work'];
const entries = smPaths
  .filter((path) => !sm.includes(`<loc>${SITE}${path}</loc>`))
  .map((path) => `  <url>\n    <loc>${SITE}${path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${['/coding/services', '/coding/work'].includes(path) ? '0.9' : '0.8'}</priority>\n  </url>`)
  .join('\n');
if (entries) sm = sm.replace('</urlset>', `${entries}\n</urlset>`);
writeFileSync(smPath, sm);

// ---------------------------------------------------------------------------
// Unknown addresses: Vercel serves this file with a real 404 status.
writeFileSync(join(OUT, '404.html'), setHead(tpl, { title: 'Page not found | BluePolaroid', desc: 'This page does not exist on BluePolaroid.', path: '/' })
  .replace(/<link rel="canonical"[^>]*>\s*/, '')
  .replace(/(<meta name="(?:robots|googlebot)" content=")[^"]*(")/g, '$1noindex$2'));

// Tell IndexNow search engines (Bing and others) which pages exist. Production builds only; never fails the build.
const INDEXNOW_KEY = '18893a73ce99e677f81ca3c53cd11f61'; // public by design: it only proves ownership of the site
if (process.env.VERCEL_ENV === 'production') {
  const urlList = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  try {
    const r = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(SITE).host, key: INDEXNOW_KEY, keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`, urlList }),
      signal: AbortSignal.timeout(10000),
    });
    console.log(`indexnow: ${r.status} for ${urlList.length} URLs`);
  } catch (e) {
    console.log(`indexnow skipped: ${e.message}`);
  }
}
