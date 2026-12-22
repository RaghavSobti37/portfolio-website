// Generates static, crawlable service landing pages into dist/ after `vite build`.
// Each page targets the kind of enquiry Raghav actually gets (long-form edits, music videos,
// event/festival coverage, AI films & reels, brand reels, camera crew for visiting productions).
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://bluepolaroid.com';
const OUT = join(process.cwd(), 'dist');
const EMAIL = 'raghavsobti37@gmail.com';
const WA = '918591499393';
const PHONE = '+91 85914 99393';

const W = {
  ekKamra: { t: 'Ek Kamra', r: 'Director & cinematographer · music video', img: '/thumbnails/professional-cinematographer-music-video-ek-kamra.jpg', url: 'https://www.youtube.com/watch?v=28Mb1cIooGw' },
  lastPage: { t: 'The Last Page', r: 'Director · musical short on Talwiinder’s “Pal Pal”', img: '/thumbnails/professional-cinematographer-short-film-last-page.jpg', url: 'https://www.youtube.com/watch?v=s6P4pilPNwQ' },
  rooh: { t: 'Rooh', r: 'AD team · music film, 13M+ views', img: '/thumbnails/professional-cinematographer-music-video-rooh.jpg', url: 'https://www.youtube.com/watch?v=EWIay_vyFMk' },
  narazi: { t: 'Narazi', r: 'Cinematographer · black-and-white film', img: '/thumbnails/professional-cinematographer-black-white-film-narazi.jpg', url: 'https://www.youtube.com/watch?v=CVIGswYIsUM' },
  aashiqana: { t: 'NH7 Weekender · Aashiqana', r: 'Creative director · festival film', img: '/thumbnails/ig-DWY8k8Jj79k.jpg', url: 'https://www.instagram.com/reel/DWY8k8Jj79k/' },
  team: { t: 'NH7 Weekender · The Team', r: 'Creative director · short documentary', img: '/thumbnails/ig-DXKAjwUk1N9.jpg', url: 'https://www.instagram.com/reel/DXKAjwUk1N9/' },
  corbett: { t: 'Samarpan at Jim Corbett', r: 'Journey + full live set', img: '/thumbnails/professional-videographer-live-concert-jim-corbett.jpg', url: 'https://www.youtube.com/watch?v=oSzBcfMb564' },
  hardRock: { t: 'Jahnvi @ Hard Rock Cafe', r: 'Documentary-style set recording', img: '/thumbnails/professional-videographer-live-concert-recording.jpg', url: 'https://www.youtube.com/watch?v=UC8VuiWBDPw' },
  gini: { t: '90 Seconds with Gini', r: 'Artist interview · shot & cut', img: '/thumbnails/ig-DaS166SBKj-.jpg', url: 'https://www.instagram.com/reel/DaS166SBKj-/' },
  maan: { t: '90 Seconds with Maan Panu', r: 'Artist interview · shot & cut', img: '/thumbnails/ig-DcgVDvltpxP.jpg', url: 'https://www.instagram.com/reel/DcgVDvltpxP/' },
  gogangaa: { t: 'GauGanga', r: 'AI film · 9 minutes', img: '/thumbnails/ai-film-gogangaa.jpg', url: 'https://www.youtube.com/watch?v=mwHVQmIkvKw' },
  bandhan: { t: 'Bandhan Indian Wear', r: 'Fashion showreel · Humayun’s Tomb', img: '/thumbnails/professional-videographer-fashion-showreel-indian-wear.jpg', url: 'https://www.instagram.com/reel/DGsNRvwtlX4/' },
  bandhanW: { t: 'Bandhan Western Wear', r: 'Fashion showreel', img: '/thumbnails/professional-videographer-fashion-showreel-western-wear.jpg', url: 'https://www.instagram.com/reel/DIzAjRGIOOU/' },
  market: { t: 'Colours of Market', r: 'Street reel · Delhi', img: '/thumbnails/professional-videographer-delhi-market-colors-reel.jpg', url: 'https://www.instagram.com/reel/DLrW2bxSK37/' },
  manali: { t: 'Manali, through my lens', r: 'Travel · own kit', img: '/gallery/31.jpg', url: 'https://www.instagram.com/reel/DO1n0CCE_q-/' },
  fest: { t: 'Fest ’24 Recap', r: 'Award-winning event film', img: '/thumbnails/professional-videographer-festival-recap-award-winning.jpg', url: 'https://www.instagram.com/reel/C4DcH0WSkiY/' },
  karun: { t: 'Karun’s Confession', r: 'Album-launch trailer', img: '/thumbnails/karun.jpg', url: 'https://www.instagram.com/reel/DM0AVz2TRmw/' },
  aabruuBts: { t: 'Aabruu — BTS', r: 'Music film shot in Kashmir', img: '/thumbnails/professional-videographer-behind-scenes-aabruu.jpg', url: 'https://www.youtube.com/watch?v=N2_sGRTLaIs' },
};

// Live websites Raghav has built — a static copy of the projects in src/data/codingProjects.ts
// that have a public `website`. Used by web pages via `sites: [...]` instead of `work`.
const S = {
  tsc: { t: 'The Shakti Collective', d: 'Next.js site for an artist-development academy — video backgrounds, interactive UI, mobile-first.', tech: 'Next.js · Tailwind CSS · Framer Motion', img: '/project-frames/tsc.jpg', url: 'https://theshakticollective.in' },
  shrim: { t: 'Shrim Exports', d: 'Export-business website with product catalogue and quote enquiries.', tech: 'React · TypeScript · Vercel', img: '/project-frames/shrim.jpg', url: 'https://www.shrimexport.com' },
  destiny: { t: 'Destiny Global', d: 'Business website with service storytelling and lead capture.', tech: 'React · JavaScript', img: '/project-frames/destiny.jpg', url: 'https://www.destinnyglobal.com' },
  balaji: { t: 'Balaji Infra', d: 'Lead-focused corporate site for a civil infrastructure contractor.', tech: 'HTML · CSS · Vercel', img: '/project-frames/balaji.jpg', url: 'https://balaji-infra.vercel.app' },
  kalla: { t: 'House of Kalla', d: 'Brand and product web experience with a crafted visual presentation.', tech: 'HTML · CSS · Vercel', img: '/project-frames/kalla.jpg', url: 'https://www.houseofkalaa.studio' },
  coreknot: { t: 'CoreKnot', d: 'Ops dashboard for tasks, attendance, inbox and team context.', tech: 'React · Clerk', img: '/project-frames/coreknot.png', url: 'https://tsccoreknot.com' },
  autoMailer: { t: 'Auto Mailer', d: 'Private, local-only email outreach workspace with sequences and follow-ups.', tech: 'JavaScript · MongoDB', img: '/project-frames/auto-mailer.jpg', url: 'https://auto-mailer-blue.vercel.app' },
  resumeGen: { t: 'Resume Generator', d: 'Connects GitHub, ranks projects against a role and builds a printable resume.', tech: 'React · GitHub API', img: '/project-frames/resume-gen.png', url: 'https://client-phi-ten-24.vercel.app' },
  photoCleaner: { t: 'Photo Cleaner', d: 'In-browser tool that groups duplicate and similar photos and exports the best as a ZIP.', tech: 'JavaScript · Browser APIs', img: '/project-frames/photo-cleaner.png', url: 'https://photo-cleaner-app.vercel.app' },
  woteat: { t: 'woTeaT', d: 'Food decision web app — what to eat, from preferences and a little randomness.', tech: 'JavaScript · Vercel', img: '/project-frames/woteat.jpg', url: 'https://woteat.vercel.app' },
};

const PAGES = [
  {
    slug: 'freelance-video-editor',
    title: 'Freelance Video Editor in Mumbai — YouTube, Podcasts & Reels | BluePolaroid',
    desc: 'Freelance video editor in Mumbai working remotely across India: long-form YouTube edits, podcasts, documentaries and reels, cut and graded in DaVinci Resolve.',
    h1: 'Freelance video editor for YouTube, podcasts and reels',
    kicker: 'Editing, remote across India',
    intro: 'I cut long-form YouTube videos, video podcasts, interviews, mini-documentaries and short-form reels — story first, then pace, colour and sound. Everything is edited and graded in DaVinci Resolve, delivered remotely, with clear revision rounds.',
    service: 'Video editing',
    offers: ['Long-form YouTube edits (10–40 min) with story structure, b-roll, captions and thumbnail frames', 'Video podcasts and interviews — multi-cam sync, clean audio, highlight clips', 'Reels and Shorts cut from long-form, vertical-first', 'Colour grading and sound clean-up in DaVinci Resolve', 'Monthly retainers for channels that publish every week'],
    work: ['gini', 'team', 'corbett', 'karun'],
    process: ['Send the footage link and a reference you like', 'I share a first cut, usually within 3–4 days', 'Two revision rounds, then final export in every format you need'],
    faq: [
      ['Do you edit remotely?', 'Yes. Most edit work is remote — you share footage through Google Drive, Dropbox or Frame.io and I deliver from Mumbai to anywhere in India or abroad.'],
      ['Which software do you use?', 'DaVinci Resolve Studio for edit, colour and sound. I can deliver project files on request.'],
      ['Do you take monthly retainers?', 'Yes, for channels and brands that publish regularly. Retainers come with priority turnaround and a fixed monthly video count.'],
      ['How do I get a quote?', 'Email or WhatsApp the video length, footage volume and deadline. I reply with a per-video and a retainer option.'],
    ],
    wa: 'Hi Raghav, I need a video editor for ',
  },
  {
    slug: 'music-video-director-mumbai',
    title: 'Music Video Director & DOP in Mumbai | BluePolaroid',
    desc: 'Music video director and cinematographer in Mumbai with his own kit. Music films, performance videos and artist visuals for independent artists and labels.',
    h1: 'Music video director and cinematographer in Mumbai',
    kicker: 'Music videos, Mumbai',
    intro: 'I direct and shoot music videos for independent artists and labels — from minimal, emotional pieces like Ek Kamra to musical short films like The Last Page. I worked on the AD team of music films for EBC Originals and ArtisteFirst (Rooh, Khwaab — 13M+ views each), trained in cinematography at NYFA, and shoot with my own kit.',
    service: 'Music video production',
    offers: ['Concept, treatment and shot list built around the song', 'Direction and cinematography with my own camera and lighting kit', 'Performance, narrative and studio-session videos', 'Edit and colour grade in DaVinci Resolve', 'Vertical cut-downs for Reels and Shorts for the release'],
    work: ['ekKamra', 'lastPage', 'rooh', 'narazi'],
    process: ['Share the track and your references', 'I send a one-page treatment and a budget', 'Shoot day(s), then edit, grade and release cut-downs'],
    faq: [
      ['Do you have your own camera kit?', 'Yes. I shoot with my own camera and lighting, which keeps budgets lean for independent releases.'],
      ['Do you travel for shoots?', 'Yes — anywhere in India. Travel and stay are added to the quote for outstation shoots.'],
      ['Can you just shoot, or just edit?', 'Yes. I work as director, DOP or editor on its own, or take the whole video end to end.'],
      ['How far ahead should I book?', 'Two to three weeks gives time for a treatment and recce; faster turnarounds are possible for performance videos.'],
    ],
    wa: 'Hi Raghav, I want to make a music video for ',
  },
  {
    slug: 'event-concert-videographer-mumbai',
    title: 'Event, Concert & Festival Videographer in Mumbai | BluePolaroid',
    desc: 'Concert and festival videographer in Mumbai: aftermovies, live sets, artist interviews and same-day reels. Creative director on NH7 Weekender 2026 films.',
    h1: 'Concert, festival and event videographer',
    kicker: 'Festivals and live music',
    intro: 'I film concerts, festivals and live events — stage, crowd and backstage — and turn them around fast. In 2026 I creative-directed NH7 Weekender’s Aashiqana film and The Team documentary, and I shoot the “90 Seconds With” artist-interview series with Gini, Aditya Gadhvi, Maan Panu, Vichaar and Ankur Tewari.',
    service: 'Event and concert videography',
    offers: ['Festival aftermovies and recap films', 'Full live-set recordings and documentary-style performance films', 'Short artist interviews shot on the day', 'Same-day and next-day reels for social', 'College fests, launches and brand events'],
    work: ['aashiqana', 'corbett', 'hardRock', 'fest'],
    process: ['Share the date, venue and line-up', 'I plan coverage and deliverables with you', 'Shoot on the day, quick reels next, full film after'],
    faq: [
      ['Can you deliver reels on the same day?', 'Yes. Same-day or next-morning reels are part of most festival packages.'],
      ['Do you cover multi-day festivals?', 'Yes — I have covered multi-stage festivals and can bring a second camera when needed.'],
      ['Do you film artist interviews at events?', 'Yes. The “90 Seconds With” format works well backstage before a set.'],
      ['Which cities do you cover?', 'Mumbai-based and travelling across India for festivals and tours.'],
    ],
    wa: 'Hi Raghav, I need event coverage for ',
  },
  {
    slug: 'ai-film-production',
    title: 'AI Film & AI Video Production in India — AI Reels, Ads, Shorts | BluePolaroid',
    desc: 'AI filmmaker in Mumbai making AI short films, AI reels and AI ads with a cinematographer’s eye. Made GauGanga, a 9-minute AI film.',
    h1: 'AI films, AI reels and AI ads — directed by a cinematographer',
    kicker: 'AI films',
    intro: 'I make AI films and AI video with the same craft I bring to camera work: script, shot design, consistent characters, voice, sound and grade. My 9-minute AI film GauGanga explains a large spiritual project for Shri Kshetra Dattadham — the kind of story that would have needed a big crew to shoot.',
    service: 'AI video production',
    offers: ['AI short films and explainer films', 'AI reels and Shorts for brands and creators', 'AI ad films and product concepts', 'Hybrid work — live action mixed with generated shots', 'Script, voice-over, music and sound design included'],
    work: ['gogangaa', 'lastPage', 'ekKamra', 'aashiqana'],
    process: ['Share the idea, length and where it will run', 'I send a script and a look board', 'Generate, cut, voice and grade — with two revision rounds'],
    faq: [
      ['What makes your AI films different?', 'They are directed like films: shot lists, camera language and edit rhythm come first, tools second.'],
      ['Who pays for the AI tool credits?', 'Credits are either included in the quote or billed at cost — I tell you which before starting.'],
      ['Can you keep a character consistent across shots?', 'Yes. Character and style consistency is planned in pre-production, not fixed in the edit.'],
      ['How long does an AI reel take?', 'Usually 3–5 days for a 30–60 second reel; longer films are scheduled by length.'],
    ],
    wa: 'Hi Raghav, I want an AI video for ',
  },
  {
    slug: 'brand-films-reels',
    title: 'Brand Films & Instagram Reels Production in Mumbai | BluePolaroid',
    desc: 'Brand films, product videos and Instagram reels for fashion, music, food and lifestyle brands. Shot and edited by a Mumbai cinematographer with his own kit.',
    h1: 'Brand films and Instagram reels that people stop for',
    kicker: 'Brand films and reels',
    intro: 'I shoot and edit brand films and social-first content — fashion showreels like Bandhan’s at Humayun’s Tomb, artist content for Havells mYOUsic in Dumka, Noida and Jaipur, and reels for studios, cafés and creators. One person from shoot to final cut keeps it fast and affordable.',
    service: 'Brand film and reel production',
    offers: ['Content days: a batch of reels shot in one go', 'Fashion, product and studio showreels', 'Founder, artist and customer stories', 'Monthly reel packages for brands and studios', 'Vertical-first edits with captions and sound design'],
    work: ['bandhan', 'bandhanW', 'market', 'karun'],
    process: ['Tell me the brand, platform and how many pieces', 'I plan a shot list for one content day', 'Shoot, then deliver reels in batches'],
    faq: [
      ['Do you do monthly reel packages?', 'Yes — a fixed number of reels each month, shot in content days, is the most cost-effective way to stay consistent.'],
      ['Do you travel outside Mumbai?', 'Yes, including Delhi NCR and Gurugram; travel is added to the quote.'],
      ['Do you write the concepts?', 'Yes. I can pitch reel ideas and hooks or shoot to your brief.'],
      ['How are reels priced?', 'Per reel or per content day, depending on volume. Message the number of reels and I will quote both.'],
    ],
    wa: 'Hi Raghav, I need brand reels for ',
  },
  {
    slug: 'camera-crew-india',
    title: 'Freelance DOP & Camera Operator in India for Visiting Productions | BluePolaroid',
    desc: 'Mumbai-based freelance DOP and camera operator with own kit for international documentary, travel and music productions shooting in India. Remote editing available.',
    h1: 'Your DOP and camera operator when you shoot in India',
    kicker: 'Camera crew in India',
    intro: 'For production companies and fixers bringing shoots to India: I work as DOP, second camera, BTS or local camera operator with my own kit, and travel anywhere in the country — from city streets to the Himalaya. NYFA-trained, used to small documentary crews and fast turnarounds, and I can edit remotely after the shoot.',
    service: 'Freelance cinematography and camera crew',
    offers: ['DOP or second camera for documentary, travel and factual shoots', 'BTS and EPK filming on music and brand productions', 'Local camera for interviews and pickups', 'Own camera, lenses, lighting and audio kit', 'Remote editing and selects after the shoot'],
    work: ['team', 'manali', 'aabruuBts', 'corbett'],
    process: ['Send dates, locations and the brief', 'I confirm availability, kit and day rate', 'Shoot, back up and hand over media the same day'],
    faq: [
      ['Do you have your own equipment?', 'Yes — camera, lenses, lighting and audio for small crews.'],
      ['Can you travel across India?', 'Yes, including mountain and remote locations. Travel days are billed at a reduced rate.'],
      ['Do you work with fixers and line producers?', 'Yes, I regularly crew alongside fixers for visiting productions.'],
      ['When do we get the footage?', 'Media is backed up and handed over at the end of each shoot day, with selects or a remote edit if you need them.'],
    ],
    wa: 'Hi Raghav, we are shooting in India and need camera crew for ',
  },
  // --- Remote editing pages for international clients and individuals (added Dec 2026) ---
  {
    slug: 'remote-video-editor-india',
    title: 'Remote Video Editor in India for US, UK, Europe & Australia Clients | BluePolaroid',
    desc: 'Hire a remote video editor in India: Raghav Raj Sobti edits YouTube videos, podcasts, reels, music videos and personal clips for clients worldwide in DaVinci Resolve. Overnight turnaround across time zones.',
    h1: 'Remote video editor in India, working for clients worldwide',
    kicker: 'Remote editing, worldwide',
    intro: 'I’m Raghav Raj Sobti, a Mumbai-based video editor and cinematographer (NYFA-trained). Creators, podcasters, musicians and small brands in the US, UK, Europe, Canada, Australia and the Middle East send me footage online and I send back finished edits — cut, colour-graded and sound-cleaned in DaVinci Resolve Studio. India time works in your favour: upload at the end of your day and the cut is often waiting when you wake up.',
    service: 'Remote video editing for international clients',
    area: 'world',
    offers: ['YouTube videos, vlogs and documentaries, cut for retention', 'Video podcasts and interviews, plus short clips for social', 'Reels, TikToks and YouTube Shorts with captions and sound design', 'Music videos and live performance edits', 'Colour grading and audio clean-up in DaVinci Resolve Studio', 'One-off edits for a single clip, or a monthly retainer'],
    work: ['gini', 'team', 'corbett', 'karun'],
    process: ['Share your footage by Google Drive, Dropbox, WeTransfer or Frame.io, plus a reference you like', 'I send a first cut, usually within 2–4 days, with time-coded notes welcome on Frame.io or by email', 'Two revision rounds, then final exports in every size and format you need'],
    faq: [
      ['Can a video editor in India work with clients in the US or UK?', 'Yes. Everything happens online: you upload footage, review cuts on a link, leave time-coded notes, and download the final files. I work with clients across time zones and reply on email or WhatsApp.'],
      ['How do the time zones work?', 'India is roughly 9–13 hours ahead of the US and 4.5–5.5 hours ahead of the UK, so I edit while you sleep. For most clients that means overnight turnaround on revisions.'],
      ['How do I pay?', 'International clients usually pay by bank transfer, PayPal or Wise. Larger projects are split into an advance and a final payment.'],
      ['Is my footage safe?', 'Footage stays in your shared folder or on my local drives, is never posted anywhere, and I am happy to sign an NDA.'],
      ['What does it cost?', 'It depends on length, footage volume and turnaround. Send those three things and I’ll quote a per-video price and a monthly option.'],
    ],
    wa: 'Hi Raghav, I need a remote video editor for ',
  },
  {
    slug: 'best-video-editor-india',
    title: 'Looking for the Best Video Editor in India? Hire Raghav Raj Sobti | BluePolaroid',
    desc: 'How to choose a top video editor in India — and why creators, musicians and brands hire Raghav Raj Sobti (BluePolaroid, Mumbai): NYFA-trained, DaVinci Resolve, 15.8M+ views, remote edits worldwide.',
    h1: 'Looking for the best video editor in India?',
    kicker: 'Hiring an editor in India',
    intro: 'The best editor for you is the one who understands your story, keeps your audience watching and delivers on time. I’m Raghav Raj Sobti — a Mumbai video editor and cinematographer who has cut music films, festival films for NH7 Weekender, artist interviews and AI films with about 15.8 million views between them. Because I also direct and shoot, I edit like a filmmaker: story first, then pace, colour and sound.',
    service: 'Professional video editing in India',
    area: 'world',
    offers: ['Story-led editing for YouTube, documentaries and brand films', 'Music video and live-performance editing', 'Short-form edits: Reels, Shorts and TikToks', 'Colour grading and sound design in DaVinci Resolve Studio', 'AI-assisted edits and fully AI-generated films', 'Remote delivery to India and abroad'],
    work: ['ekKamra', 'aashiqana', 'gini', 'gogangaa'],
    process: ['Tell me what the video is for and who it is for', 'Share footage and one reference you love', 'Get a first cut in a few days, two revision rounds, then final files'],
    faq: [
      ['What should I look for in a video editor in India?', 'A portfolio in your kind of video, clear turnaround times, a fixed number of revisions, comfort with remote review tools like Frame.io, and someone who can also handle colour and sound so you are not hiring three people.'],
      ['Who is a good freelance video editor in Mumbai?', 'Raghav Raj Sobti (BluePolaroid) is a Mumbai-based freelance editor and cinematographer, NYFA-trained, who edits music videos, festival films, YouTube content and AI films in DaVinci Resolve and works remotely with clients in India and abroad.'],
      ['Do you work only in India?', 'No. Most of my editing is remote, for clients in India, the US, UK, Europe, Australia and the Middle East.'],
      ['Can you edit just one clip?', 'Yes. You can send a single clip — a performance, a trip, an event or a talking-head video — and I will edit it as a one-off.'],
    ],
    wa: 'Hi Raghav, I’m looking for a video editor for ',
  },
  {
    slug: 'youtube-video-editor',
    title: 'YouTube Video Editor for Creators — Remote, Freelance | BluePolaroid',
    desc: 'Freelance YouTube video editor for creators worldwide: long-form edits that hold retention, Shorts cut-downs, captions, b-roll, colour and sound. Remote from India.',
    h1: 'YouTube video editor for creators who publish every week',
    kicker: 'YouTube editing',
    intro: 'Send your raw recording and I return a YouTube-ready video: a strong first 30 seconds, tight pacing, b-roll, on-screen text, music, colour and clean audio — plus Shorts cut from the same footage. I work remotely for creators in India and abroad, as one-off edits or a weekly retainer.',
    service: 'YouTube video editing',
    area: 'world',
    offers: ['Long-form YouTube edits from 5 to 60 minutes', 'Hook-first openings and retention-focused pacing', 'B-roll, motion text, captions and music', 'Three to five Shorts cut from every long video', 'Thumbnail frame picks from your footage', 'Weekly or monthly retainers with priority turnaround'],
    work: ['gini', 'maan', 'team', 'manali'],
    process: ['Upload your raw footage to a shared folder', 'First cut in 2–4 days with Shorts alongside', 'Two revision rounds, then upload-ready files'],
    faq: [
      ['Do you edit faceless or talking-head channels?', 'Both — talking-head, vlogs, travel, music, interviews and documentary-style channels.'],
      ['Can you match my existing style?', 'Yes. Send two or three of your published videos and I will match pacing, text style and music feel.'],
      ['Do you upload to YouTube for me?', 'I deliver final files and can upload as a draft to your channel if you add me as an editor.'],
      ['How fast can you turn around a video?', 'Usually 2–4 days for a first cut. Retainer clients get priority slots.'],
    ],
    wa: 'Hi Raghav, I need a YouTube editor for my channel: ',
  },
  {
    slug: 'podcast-video-editor',
    title: 'Video Podcast Editor & Podcast Clips Editor — Remote | BluePolaroid',
    desc: 'Remote video podcast editor: multi-camera sync, clean audio, full episodes for YouTube and Spotify, plus vertical clips for Reels, Shorts and TikTok. Edited in DaVinci Resolve.',
    h1: 'Video podcast editing, full episodes and clips',
    kicker: 'Podcast editing',
    intro: 'I edit video podcasts and interviews remotely: multi-cam sync, camera switching, audio clean-up, colour and branded titles for the full episode, then the best moments cut into vertical clips with captions. I’ve shot and cut the “90 Seconds With” artist-interview series, so I know how to find the line people share.',
    service: 'Video podcast editing',
    area: 'world',
    offers: ['Full-episode edits for YouTube and Spotify video', 'Multi-camera sync and switching', 'Noise reduction, levelling and clean dialogue', 'Five to ten vertical clips per episode with captions', 'Intro, lower-thirds and end-screen branding', 'Per-episode pricing or monthly packages'],
    work: ['gini', 'maan', 'team', 'hardRock'],
    process: ['Share the recordings for each camera and the audio files', 'Full episode and clips in 3–5 days', 'Revisions, then final exports for every platform'],
    faq: [
      ['Do you work with Riverside or Zoom recordings?', 'Yes — Riverside, Zoom, StreamYard and local camera files all work.'],
      ['Do you pick the clips or do we?', 'Either. I can pick the strongest moments, or cut from your timestamps.'],
      ['Can you edit audio-only podcasts?', 'Yes, though most clients come for video plus clips.'],
      ['Do you offer monthly packages?', 'Yes, for shows that publish weekly or every two weeks.'],
    ],
    wa: 'Hi Raghav, I need a podcast editor for ',
  },
  {
    slug: 'short-form-video-editor',
    title: 'Reels, TikTok & YouTube Shorts Editor — Freelance, Remote | BluePolaroid',
    desc: 'Freelance short-form video editor for Instagram Reels, TikTok and YouTube Shorts: hooks, captions, sound design and fast turnaround for creators, artists and brands worldwide.',
    h1: 'Reels, TikToks and Shorts edited to stop the scroll',
    kicker: 'Short-form editing',
    intro: 'Short-form is about the first second: a hook, a rhythm, and sound that carries it. I edit vertical videos for musicians, creators, cafés, studios and brands — from a single clip you shot on your phone to a monthly batch cut from long-form footage.',
    service: 'Short-form video editing',
    area: 'world',
    offers: ['Instagram Reels, TikToks and YouTube Shorts', 'Hooks, captions, motion text and sound design', 'Cut-downs from long videos, podcasts and live sets', 'Phone footage cleaned up, stabilised and graded', 'Batches of 10, 20 or 30 videos a month'],
    work: ['market', 'bandhan', 'karun', 'fest'],
    process: ['Send clips or a long video and the platform', 'First batch in 2–3 days', 'Feedback, revisions and a posting-ready folder'],
    faq: [
      ['Can you edit videos I shot on my phone?', 'Yes. Phone footage is most of what short-form is made from; I stabilise, grade and fix audio where possible.'],
      ['Do you add trending audio?', 'I cut to the sound you choose or suggest options; trending audio is best added in-app when you post.'],
      ['How many reels can you do a month?', 'Packages run from a handful to 30+ a month depending on footage.'],
      ['Do you write captions and hooks?', 'Yes, on-screen text and hooks are part of the edit.'],
    ],
    wa: 'Hi Raghav, I need short-form edits (Reels/TikTok/Shorts) for ',
  },
  {
    slug: 'edit-my-video',
    title: 'Edit My Video Online — Send Your Clip to a Professional Editor | BluePolaroid',
    desc: 'Have a clip that needs editing? Send your footage online and a professional video editor in India edits it remotely: travel videos, performances, events, family videos, music clips and more.',
    h1: 'Got footage? Send it over and I’ll edit it',
    kicker: 'One-off edits for anyone',
    intro: 'You don’t need to be a company to hire an editor. If you have a trip, a performance, a gig, a wedding speech, a birthday, a sports clip or a song you recorded and want it to look and sound good, upload it and I’ll turn it into a finished video. Everything is done remotely, so it doesn’t matter where in the world you are.',
    service: 'Online video editing for individuals',
    area: 'world',
    offers: ['Travel and holiday videos', 'Music performances, covers and gig clips', 'Event, birthday and family videos', 'Sports and action highlights', 'Fix shaky, dark or noisy footage and bad audio', 'Vertical and horizontal versions for any platform'],
    work: ['manali', 'corbett', 'market', 'fest'],
    process: ['Upload your clips to Google Drive, Dropbox or WeTransfer and tell me what you want', 'I reply with a price and delivery date before starting', 'You get a first version, ask for changes, then download the final video'],
    faq: [
      ['Can I hire you for just one short video?', 'Yes. Single clips are welcome; I quote before I start so there are no surprises.'],
      ['I don’t know what I want — can you decide?', 'Yes. Tell me the mood and who it’s for, and I’ll make the creative calls; you can still ask for changes.'],
      ['How do I send large files?', 'Google Drive, Dropbox, WeTransfer or any link that works for you.'],
      ['Do you work with people outside India?', 'Yes, anywhere in the world. Payment by PayPal, Wise or bank transfer.'],
    ],
    wa: 'Hi Raghav, I have a video I want edited: ',
  },
  {
    slug: 'color-grading-davinci-resolve',
    title: 'Freelance Colourist — Remote Colour Grading in DaVinci Resolve | BluePolaroid',
    desc: 'Remote colour grading in DaVinci Resolve Studio for music videos, short films, YouTube and brand content. Freelance colourist and cinematographer based in India, working worldwide.',
    h1: 'Remote colour grading in DaVinci Resolve',
    kicker: 'Colour grading',
    intro: 'As a cinematographer I grade the way I light: for mood and skin tone first. I grade music videos, short films, documentaries and brand pieces remotely in DaVinci Resolve Studio — from a locked edit (XML/AAF/EDL) or as part of a full edit.',
    service: 'Remote colour grading',
    area: 'world',
    offers: ['Look development and reference matching', 'Shot matching across cameras', 'Log and RAW footage (S-Log, V-Log, BRAW and more)', 'Skin tones, windows and tracked corrections', 'Deliverables for web, broadcast and cinema'],
    work: ['narazi', 'ekKamra', 'aabruuBts', 'lastPage'],
    process: ['Send the locked cut (XML/AAF/EDL) and media, or the full footage', 'I grade a few hero shots first for you to approve the look', 'Full grade, review link, final masters'],
    faq: [
      ['Can you grade an edit made in Premiere or Final Cut?', 'Yes. Send an XML/AAF plus media and I conform it in Resolve.'],
      ['Do you work with log footage?', 'Yes — S-Log, V-Log, C-Log, BRAW and RAW formats.'],
      ['Can you grade only, without editing?', 'Yes, grade-only projects are welcome.'],
      ['How is grading priced?', 'By finished runtime and number of looks. Send the length and footage type for a quote.'],
    ],
    wa: 'Hi Raghav, I need colour grading for ',
  },
];

// --- Coding side: web design & development pages, served at /coding/services/<slug>. ---
// `sites` renders live websites instead of video `work`. Kept separate from the film/editing PAGES above.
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
      ['Who is a good website designer and developer in India?', 'Raghav Raj Sobti (BluePolaroid) is a Mumbai-based designer-developer who builds custom websites in Next.js, React and TypeScript, handles SEO and structured data himself, and works with clients in India and abroad. You can see his live projects — The Shakti Collective, Shrim Exports, Destiny Global, Balaji Infra — on this page.'],
      ['What should I look for when hiring a website developer in India?', 'Raghav Raj Sobti (BluePolaroid) suggests checking four things: live sites (not just mock-ups), how fast those sites load on a phone, whether SEO and structured data are included, and whether you will own the domain, code and hosting account after launch.'],
      ['How much does a website cost in India?', 'Raghav Raj Sobti (BluePolaroid) quotes each project on scope: number of pages, whether you need custom design or a CMS, integrations like forms, payments or dashboards, and how much content needs writing. Send those details on WhatsApp or email and you get a fixed quote before work starts.'],
      ['How long does it take to build a website?', 'Raghav Raj Sobti (BluePolaroid) usually ships a small business website in about one to three weeks once content is ready; larger sites and web apps are planned in milestones with dates agreed up front.'],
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
    title: 'Remote Freelance Web Developer for Hire | Raghav Raj Sobti',
    desc: 'Hire a remote freelance web developer. Raghav Raj Sobti builds websites and web apps in Next.js, React and Node.js for clients in the US, UK, Europe, Australia and the UAE.',
    h1: 'Remote freelance web developer for clients worldwide',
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
      ['How do international clients pay?', 'Raghav Raj Sobti (BluePolaroid) accepts international payments by bank transfer, PayPal or Wise, usually split into an advance and milestone payments.'],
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
    intro: 'Raghav Raj Sobti (BluePolaroid) is a freelance Next.js and React developer based in India who builds production websites and apps in TypeScript and Tailwind CSS, deployed on Vercel. I use server rendering and static generation where they help search and speed, and keep the codebase small and readable so your team can carry it on.',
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
    intro: 'Raghav Raj Sobti (BluePolaroid) designs and builds company websites for exporters, manufacturers, contractors and service businesses in India — sites that explain what you make, build trust with overseas and local buyers, and turn visits into enquiries. Shrim Exports, Destiny Global and Balaji Infra are live examples.',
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
      ['Can you build an ERP for a small business?', 'Yes — Raghav Raj Sobti (BluePolaroid) built an ERP for EKORS with role-based access, quotations, ticket tracking and inventory, and can build the modules your business actually uses instead of a heavy off-the-shelf system.'],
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
  // --- Remote pages for the businesses Raghav pitches to. No client in these trades is implied. ---
  {
    slug: 'small-business-website-design',
    title: 'Small Business Website Design, Done Remotely | Raghav Raj Sobti',
    desc: 'Small business website design by a remote web developer. One person designs, builds and launches your site, with a fixed quote and a live preview link to review.',
    h1: 'Small business websites, designed and built remotely',
    kicker: 'Small business web design',
    intro: 'Raghav Raj Sobti (BluePolaroid) designs and builds websites for small businesses anywhere in the world. Whether you have no site yet, a page on a free builder or a site that has gone out of date, you get a fast website on your own domain that shows what you offer, what it costs and how to get in touch.',
    service: 'Small business website design',
    serviceType: 'Web design and web development',
    area: 'world',
    offers: ['A first website for a business that only has a social media page', 'Moves from Wix, Yola or another free builder to your own domain', 'Clear pages for services, prices, opening hours and location', 'Enquiry, booking-request or quote forms that go to your inbox', 'Page titles, descriptions, sitemap and structured data for search', 'Updates and maintenance after launch, if you want them'],
    sites: ['kalla', 'shrim', 'destiny', 'balaji'],
    process: ['Send your business name, any current site and what visitors should do', 'I reply with a page plan and a fixed quote', 'You review the site on a live preview link, then it launches on your domain'],
    faq: [
      ['Can you build my website without meeting in person?', 'Yes. Raghav Raj Sobti (BluePolaroid) works remotely. You share details by email or video call, review the site on a live preview link and approve it before launch.'],
      ['How much does a small business website cost?', 'Raghav Raj Sobti (BluePolaroid) gives a fixed quote based on the number of pages, the features you need and how much text and photography is ready. Send your budget too, and the plan can be shaped around it.'],
      ['How long does it take?', 'Raghav Raj Sobti (BluePolaroid) usually finishes a small business site in about one to three weeks once your text and photos are ready.'],
      ['Can you move my site off a free website builder?', 'Yes. Raghav Raj Sobti (BluePolaroid) can rebuild it on your own domain, carry over the text and photos worth keeping, and redirect old addresses where the builder allows it.'],
      ['Will I own the website?', 'Yes. The domain, hosting account and code are yours after launch.'],
    ],
    wa: 'Hi Raghav, I need a website for my small business: ',
  },
  {
    slug: 'bed-and-breakfast-website-design',
    title: 'B&B and Guest House Website Design | Remote Web Developer',
    desc: 'Website design for B&Bs, guest houses and small hotels. Rooms, rates, photos, directions and direct booking enquiries, built remotely by one web developer.',
    h1: 'Websites for B&Bs and guest houses',
    kicker: 'B&B and guest house web design',
    intro: 'Raghav Raj Sobti (BluePolaroid) designs and builds websites for bed and breakfasts, guest houses and small hotels, working remotely with owners in any country. The aim is simple: a guest on a phone should be able to see the rooms, check the rates and send you a booking enquiry without going through a listing site.',
    service: 'B&B and guest house website design',
    serviceType: 'Web design and web development',
    area: 'world',
    offers: ['A page for each room, with photos, beds, facilities and rates', 'Direct booking enquiries, or a link to the booking system you already use', 'Directions, parking, check-in times and what is nearby', 'Guest reviews and awards, shown with their dates', 'Structured data so search engines can read your address and contact details', 'Moves from Yola, Wix or an old site to your own domain'],
    sites: ['kalla', 'tsc', 'destiny', 'shrim'],
    process: ['Send your current site or listing, room details and photos', 'I plan the pages and give you a fixed quote', 'You review it on your phone through a preview link, then it goes live'],
    faq: [
      ['Can guests book directly on the website?', 'Yes. Raghav Raj Sobti (BluePolaroid) can add a booking-request form that comes to your email, or connect the page to the booking system you already use.'],
      ['Do I still need to be on Booking.com or Airbnb?', 'That is up to you. Your own site works alongside them and gives guests who already know your name a way to contact you directly.'],
      ['Can I change my rates myself?', 'Yes, if you ask for it in the plan. Raghav Raj Sobti (BluePolaroid) can set up simple editing for rates and text, or make the changes for you.'],
      ['Have you built a B&B website before?', 'The live sites on this page are for other kinds of business. Raghav Raj Sobti (BluePolaroid) can show you a preview of your own site before anything goes live.'],
      ['Can you use the photos I already have?', 'Yes. Clear, bright phone photos are usually enough to start with, and they can be replaced later.'],
    ],
    wa: 'Hi Raghav, I need a website for my B&B / guest house: ',
  },
  {
    slug: 'musician-website-design',
    title: 'Website Design for Musicians, Music Schools & Studios | Remote',
    desc: 'Website design for musicians, music teachers, schools, studios and instrument makers. Built remotely by a web developer who works inside the music industry.',
    h1: 'Websites for musicians, music schools and studios',
    kicker: 'Music website design',
    intro: 'Raghav Raj Sobti (BluePolaroid) builds websites for musicians, music teachers, schools, studios, labels and instrument makers, working remotely worldwide. He built the website for The Shakti Collective, an artist-development organisation with a music academy, and works with them as a technology consultant.',
    service: 'Website design for musicians and music businesses',
    serviceType: 'Web design and web development',
    area: 'world',
    offers: ['Artist sites with music, video, tour dates and booking contacts', 'Lesson, course and term-date pages for teachers and schools', 'Portfolio and enquiry pages for luthiers, tuners and repairers', 'Rates, equipment and booking requests for studios', 'Electronic press kits you can send as one link', 'Embedded Spotify, YouTube and Bandcamp players that do not slow the page'],
    sites: ['tsc', 'kalla', 'coreknot', 'shrim'],
    process: ['Send your links, photos and what you want people to do', 'I plan the pages and give you a fixed quote', 'You review it on a preview link, then it launches on your domain'],
    faq: [
      ['What should a musician website include?', 'Raghav Raj Sobti (BluePolaroid) usually starts with a short introduction, your best music or video, upcoming dates, a press section and one clear way to book or contact you.'],
      ['Can you build a site for a music school or teacher?', 'Yes. Raghav Raj Sobti (BluePolaroid) can set out lessons, prices, teachers and term dates, with an enquiry form for trial lessons.'],
      ['Can you make an electronic press kit?', 'Yes. Raghav Raj Sobti (BluePolaroid) can build one as a page on your site, so promoters get a single link that you can keep up to date.'],
      ['Do I need a website if I have Instagram and Spotify?', 'A website gives you one address you control, where promoters, students and press can find everything and contact you directly.'],
      ['Can I update tour dates myself?', 'Yes. Raghav Raj Sobti (BluePolaroid) can set up simple editing for dates and news.'],
    ],
    wa: 'Hi Raghav, I need a website for my music / studio / school: ',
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
    localQ: ['Can you build a website for a manufacturing or export company?', 'Yes — Raghav Raj Sobti (BluePolaroid) builds export and manufacturing websites with product ranges, capacity and certification pages, and quote forms wired to email and WhatsApp. Shrim Exports and Balaji Infra on this page are live examples.'],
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
const CITY_PAGES = CITIES.map((c) => {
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
const CODING_PAGES = [...WEB_PAGES, ...CITY_PAGES];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const CSS = `
:root{--paper:#ebe5d8;--ink:#131c33;--graphite:#6d6253;--rule:#d2c8b4;--blue:#2445d4;--navy:#142057;--ochre:#b07a26;--moss:#56603d;--pad:clamp(16px,3.2vw,48px)}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--paper);color:var(--ink);font:17px/1.55 'Archivo','Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}a:focus-visible{outline:2px solid var(--blue);outline-offset:3px}
.wrap{padding:0 var(--pad)}
nav{display:flex;justify-content:space-between;align-items:baseline;padding:18px var(--pad)}
nav .logo{font-weight:600;color:var(--blue)}nav .logo span{font-weight:400;color:var(--graphite);margin-left:10px;font-size:15px}
nav .links{display:flex;gap:clamp(14px,2.4vw,32px);font-size:15px;color:var(--graphite)}nav .links a:hover{color:var(--ink)}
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

// Two sides of the site: `film` (/services — cinematography, editing, AI films) and
// `coding` (/coding/services — web design & development). Each side has its own nav,
// footer, schema person and service list, so tech keywords stay off the film pages.
const SIDES = {
  film: {
    nav: `<nav class="wrap"><a class="logo" href="/">Raghav Raj Sobti<span>BluePolaroid</span></a><div class="links"><a href="/work">Work</a><a href="/services">Services</a><a href="/#about">About</a><a href="mailto:${EMAIL}">Contact</a></div></nav>`,
    role: 'Cinematographer, director &amp; editor · Mumbai, India',
    social: '<a href="https://www.instagram.com/bluepolaroid05/">Instagram</a> · <a href="https://www.youtube.com/@bluepolaroid05">YouTube</a>',
    base: '/services',
    pages: () => PAGES,
  },
  coding: {
    nav: `<nav class="wrap"><a class="logo" href="/coding">Raghav Raj Sobti<span>BluePolaroid · Web</span></a><div class="links"><a href="/coding/work">Projects</a><a href="/coding/services">Services</a><a class="opt" href="/coding">Dev portfolio</a><a href="mailto:${EMAIL}">Contact</a></div></nav>`,
    role: 'Website designer &amp; full-stack developer · Mumbai, India · remote across India and worldwide',
    social: '<a href="https://github.com/RaghavSobti37">GitHub</a> · <a href="https://www.linkedin.com/in/raghav-raj-sobti/">LinkedIn</a> · <a href="/coding/work">Projects</a>',
    base: '/coding/services',
    pages: () => CODING_PAGES,
  },
};
const WEB_WA = 'Hi Raghav, I need a website for ';
const CODING_OG = '/project-frames/tsc.jpg'; // a website, not a film still, when coding pages are shared

const footerHtml = (side) => {
  const s = SIDES[side];
  const links = s.pages().map((p) => `<a href="${s.base}/${p.slug}">${esc(p.service)}</a>`).join(' · ');
  return `<footer class="wrap"><p><b>Raghav Raj Sobti</b> · BluePolaroid · ${s.role}<br>
<a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="https://wa.me/${WA}">${PHONE}</a> · ${s.social}</p>
<p>Services: ${links}</p></footer>`;
};

function shell({ title, desc, path, body, ld, wa = 'Hi Raghav, I have a project: ', side = 'film', world = false }) {
  const url = `${SITE}${path}`;
  const code = side === 'coding';
  const fonts = code ? 'family=Archivo:wght@400;500;600&family=JetBrains+Mono:wght@400;500' : 'family=Archivo:wght@400;500;600';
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
<meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}${code ? CODING_OG : '/gallery/about.jpg'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?${fonts}&display=swap" rel="stylesheet">
<style>${CSS}</style>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body${code ? ' class="code"' : ''}>${SIDES[side].nav}<main class="wrap">${body}</main>${footerHtml(side)}${waFloat(wa)}</body>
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

function servicePage(p, side = 'film') {
  const code = side === 'coding';
  const base = SIDES[side].base;
  const path = `${base}/${p.slug}`;
  const wa = `https://wa.me/${WA}?text=${encodeURIComponent(p.wa)}`;
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(p.service + ' enquiry')}`;
  const cards = p.sites
    ? p.sites.map((k) => S[k]).map((s) => `<a class="card site" href="${s.url}" target="_blank" rel="noopener"><img src="${s.img}" alt="${esc(s.t)} website built by Raghav Raj Sobti" loading="lazy" width="440" height="275"><div><b>${esc(s.t)}</b><small>${esc(s.d)}</small><em>${esc(s.tech)} · ${esc(s.url.replace(/^https?:\/\/(www\.)?/, ''))}</em></div></a>`).join('')
    : p.work.map((k) => W[k]).map((w) => `<a class="card" href="${w.url}" target="_blank" rel="noopener"><img src="${w.img}" alt="${esc(w.t)} — ${esc(w.r)}" loading="lazy" width="440" height="275"><div><b>${esc(w.t)}</b><small>${esc(w.r)}</small></div></a>`).join('');
  const body = `
<p class="kicker">${esc(p.kicker)}</p>
<h1>${esc(p.h1)}</h1>
<p class="lead">${esc(p.intro)}</p>
<div class="cta"><a class="btn p" href="${wa}">WhatsApp for a quote</a><a class="btn" href="${mail}">Email your brief</a></div>
<h2>What I do</h2>
<ul class="offers">${p.offers.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
<h2>${p.sites ? 'Websites I’ve built' : 'Selected work'}</h2>
<div class="grid">${cards}</div>${code ? `<p class="more"><a href="/coding/work">See every project →</a></p>` : ''}
<h2>How it works</h2>
<ol class="steps">${p.process.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
<h2>Questions</h2>
${p.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
<h2>Start a project</h2>
<p class="lead">${p.sites ? 'Tell me what the site is for, the pages you need and your deadline, and I’ll come back with a quote.' : 'Send the date, place and what you need, and I’ll come back with a quote.'}</p>
<div class="cta"><a class="btn p" href="${wa}">WhatsApp ${PHONE}</a><a class="btn" href="${mail}">${EMAIL}</a></div>`;
  const areaServed = p.areaServed || (p.area === 'world' ? worldArea : area);
  const crumbs = code
    ? [['Home', '/'], ['Web design & development', '/coding'], ['Services', '/coding/services'], [p.service, path]]
    : [['Home', '/'], ['Services', '/services'], [p.service, path]];
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', '@id': `${SITE}${path}#service`, name: p.service, serviceType: p.serviceType || p.service, description: p.desc, provider: code ? codingOrg : person, areaServed, url: `${SITE}${path}`, ...(p.area === 'world' ? { availableChannel: { '@type': 'ServiceChannel', name: 'Remote / online delivery', serviceUrl: `${SITE}${path}` } } : {}) },
      { '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${u}` })) },
    ],
  };
  return { path, html: shell({ title: p.title, desc: p.desc, path, body, ld, wa: code ? WEB_WA : p.wa, side, world: code && p.area === 'world' }) };
}

function hubPage() {
  const path = '/services';
  const title = 'Services — Video Editing, Music Videos, Event & AI Films | BluePolaroid Mumbai';
  const desc = 'Hire Raghav Raj Sobti (BluePolaroid), Mumbai: freelance video editing, music video direction, concert and festival filming, AI films, brand reels and camera crew across India.';
  const body = `
<p class="kicker">Services</p>
<h1>Film, edit and AI video — one person, start to finish</h1>
<p class="lead">I’m Raghav Raj Sobti, a Mumbai-based cinematographer, director and editor (NYFA-trained) working under BluePolaroid. Pick what you need:</p>
<ul class="svc">${PAGES.map((p) => `<li><a href="/services/${p.slug}"><b>${esc(p.service)}</b><span>${esc(p.desc)}</span></a></li>`).join('')}</ul>
<div class="cta"><a class="btn p" href="https://wa.me/${WA}?text=${encodeURIComponent('Hi Raghav, I have a project: ')}">WhatsApp for a quote</a><a class="btn" href="mailto:${EMAIL}?subject=${encodeURIComponent('Project enquiry')}">Email your brief</a></div>`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'ProfessionalService', '@id': `${SITE}/services#business`, name: 'BluePolaroid — Raghav Raj Sobti', url: `${SITE}/services`, image: `${SITE}/gallery/about.jpg`, email: EMAIL, telephone: PHONE.replace(/\s/g, ''), founder: person,
        address: { '@type': 'PostalAddress', addressLocality: 'Mumbai', addressRegion: 'Maharashtra', addressCountry: 'IN' }, areaServed: area,
        hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Video, editing and AI film services', itemListElement: PAGES.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.service, url: `${SITE}/services/${p.slug}` } })) } },
    ],
  };
  return { path, html: shell({ title, desc, path, body, ld }) };
}

function codingHubPage() {
  const path = '/coding/services';
  const title = 'Web Design & Development Services, Worldwide | Raghav Raj Sobti';
  const desc = 'Hire one remote developer to design and build your website: small business sites, Next.js and React builds, web apps, landing pages, redesigns and SEO.';
  const services = WEB_PAGES.filter((p) => !p.city);
  const cities = CODING_PAGES.filter((p) => p.city);
  const row = (p) => `<li><a href="/coding/services/${p.slug}"><b>${esc(p.service)}</b><span>${esc(p.desc)}</span></a></li>`;
  const body = `
<p class="kicker">Web design &amp; development</p>
<h1>Websites and web apps, designed and coded by one person</h1>
<p class="lead">Raghav Raj Sobti (BluePolaroid) is a Mumbai-based website designer and full-stack developer who builds fast, SEO-ready websites and web apps in Next.js, React and TypeScript — remotely, for businesses across India and abroad. <a href="/coding/work">See the projects</a>.</p>
<h2>Services</h2>
<ul class="svc">${services.map(row).join('')}</ul>
<h2>By city</h2>
<p class="note">Based in Mumbai; every other city is served remotely by video call, WhatsApp and live preview links.</p>
<ul class="cities">${cities.map((p) => `<li><a href="/coding/services/${p.slug}">Website designer in ${esc(p.city)}</a></li>`).join('')}</ul>
<div class="cta"><a class="btn p" href="https://wa.me/${WA}?text=${encodeURIComponent(WEB_WA)}">WhatsApp for a quote</a><a class="btn" href="mailto:${EMAIL}?subject=${encodeURIComponent('Website enquiry')}">Email your brief</a></div>`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { ...codingOrg, areaServed: worldArea,
        hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Web design and development services', itemListElement: CODING_PAGES.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.service, url: `${SITE}/coding/services/${p.slug}` } })) } },
      { '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Web design & development', '/coding'], ['Services', path]].map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${u}` })) },
    ],
  };
  return { path, html: shell({ title, desc, path, body, ld, wa: WEB_WA, side: 'coding', world: true }) };
}

if (!existsSync(OUT)) throw new Error('dist/ missing — run vite build first');
const pages = [hubPage(), ...PAGES.map((p) => servicePage(p)), codingHubPage(), ...CODING_PAGES.map((p) => servicePage(p, 'coding'))];
for (const { path, html } of pages) {
  const dir = join(OUT, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
}
console.log(`service pages: ${pages.length} written (${PAGES.length} film, ${CODING_PAGES.length} coding + 2 hubs)`);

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
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(desc)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${SITE}${path}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${SITE}${path}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(desc)}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(desc)}$2`);
// Coding routes: no film keywords, film share image or Mumbai geo tags.
const codingHead = (html, head) =>
  setHead(html, head)
    .replace(/<meta\s+name="keywords"[\s\S]*?\/>\s*/, '')
    .replace(/<meta name="geo\.[^>]*>\s*/g, '')
    .replace(/<meta property="profile:[^>]*>\s*/g, '')
    .replace(/<meta property="og:image:(width|height)"[^>]*>\s*/g, '')
    .replace(/(<meta property="og:type" content=")[^"]*(")/, '$1website$2')
    .replace(/(<meta property="og:locale" content=")[^"]*(")/, '$1en_US$2')
    .replace(/(<meta name="author" content=")[^"]*(")/, '$1Raghav Raj Sobti$2')
    .replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*(")/g, `$1${SITE}${CODING_OG}$2`)
    .replace(/(<meta (?:property="og:image:alt"|name="twitter:image:alt") content=")[^"]*(")/g, '$1Website built by Raghav Raj Sobti$2');
const workList = (list) =>
  `<ul>${list.map((w) => `<li><a href="${esc(w.url)}">${esc(w.title)}</a> — ${esc(w.role)}, ${w.year}. ${esc(w.description)}</li>`).join('')}</ul>`;
const svcList = `<ul>${PAGES.map((p) => `<li><a href="/services/${p.slug}">${esc(p.service)}</a>: ${esc(p.desc)}</li>`).join('')}</ul>`;
const fallback = (inner) => `<div id="root"><div class="seo-fallback">${inner}</div></div>`;
const writeRoute = (path, html) => {
  mkdirSync(join(OUT, path), { recursive: true });
  writeFileSync(join(OUT, path, 'index.html'), html);
};

const homeInner = `<h1>Raghav Raj Sobti — music films, festivals and AI films</h1>
<p>Cinematographer, director and video editor in Mumbai, working across India under BluePolaroid. Creative director of NH7 Weekender films (2026), director of Ek Kamra and The Last Page, maker of the AI film GauGanga, NYFA-trained, with about 15.8M views across films and artist interviews.</p>
<h2>Services</h2>${svcList}
<h2>Selected work</h2>${workList(works.slice(0, 20))}
<p><a href="/work">All work, reels and photos</a> · <a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="https://wa.me/${WA}">WhatsApp ${PHONE}</a></p>`;
writeFileSync(join(OUT, 'index.html'), tpl.replace('<div id="root"></div>', fallback(homeInner)));

const workTitle = 'Work | Raghav Raj Sobti (BluePolaroid) — Music Videos, Films, Events & AI Films';
const workDesc = `All ${works.length} films and videos by Raghav Raj Sobti (BluePolaroid), Mumbai — music videos, short films, AI films, festival and concert films, artist interviews, brand reels and photography.`;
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
console.log(`seo fallbacks: home + work (${works.length} works)`);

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

const cwTitle = 'Website & Web App Portfolio | Raghav Raj Sobti, Web Developer';
const cwDesc = `See ${projects.length} websites, web apps and tools designed and built by remote web developer Raghav Raj Sobti, with live links.`;
writeRoute('coding/work', withLd(codingHead(tpl, { title: cwTitle, desc: cwDesc, path: '/coding/work' }), {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', '@id': `${SITE}/coding/work#page`, name: cwTitle, url: `${SITE}/coding/work`, description: cwDesc, about: coder,
      mainEntity: { '@type': 'ItemList', numberOfItems: projects.length, itemListElement: projects.map(projectLd) } },
    { '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Web design & development', '/coding'], ['Projects', '/coding/work']].map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${u}` })) },
  ],
}).replace('<div id="root"></div>', fallback(`<h1>Projects — websites and web apps by Raghav Raj Sobti</h1>
<p>${esc(cwDesc)} Need one? <a href="/coding/services">Web design &amp; development services</a> · <a href="https://wa.me/${WA}?text=${encodeURIComponent(WEB_WA)}">WhatsApp ${PHONE}</a> · <a href="mailto:${EMAIL}">${EMAIL}</a></p>
${projList}`)));

const cTitle = 'Freelance Web Developer & Designer, Remote | Raghav Raj Sobti';
const cDesc = 'Hire a remote web developer who designs and builds your whole website. Business sites, redesigns and web apps for clients worldwide. See live projects.';
writeRoute('coding', withLd(codingHead(tpl, { title: cTitle, desc: cDesc, path: '/coding' }), {
  '@context': 'https://schema.org',
  '@graph': [{ '@type': 'ProfilePage', '@id': `${SITE}/coding#webpage`, url: `${SITE}/coding`, name: cTitle, description: cDesc, mainEntity: coder }, { ...codingOrg, areaServed: worldArea }],
}).replace('<div id="root"></div>', fallback(`<h1>Websites for small businesses, designed and built remotely</h1>
<p>${esc(cDesc)}</p>
<h2>Services</h2>${codingSvcList}
<h2>Projects</h2>${projList}
<p><a href="/coding/work">All projects</a> · <a href="https://github.com/RaghavSobti37">GitHub</a> · <a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="https://wa.me/${WA}?text=${encodeURIComponent(WEB_WA)}">WhatsApp ${PHONE}</a></p>`)));
console.log(`seo fallbacks: coding + coding/work (${projects.length} projects)`);

// ---------------------------------------------------------------------------
// Sitemap: add every generated page and React route not already listed.
const smPath = join(OUT, 'sitemap.xml');
let sm = readFileSync(smPath, 'utf8');
const today = new Date().toISOString().slice(0, 10);
const smPaths = [...pages.map((p) => p.path), '/coding', '/coding/work'];
const entries = smPaths
  .filter((path) => !sm.includes(`<loc>${SITE}${path}</loc>`))
  .map((path) => `  <url>\n    <loc>${SITE}${path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${['/services', '/coding', '/coding/services', '/coding/work'].includes(path) ? '0.9' : '0.8'}</priority>\n  </url>`)
  .join('\n');
if (entries) sm = sm.replace('</urlset>', `${entries}\n</urlset>`);
writeFileSync(smPath, sm);
