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
`;

const nav = `<nav class="wrap"><a class="logo" href="/">Raghav Raj Sobti<span>BluePolaroid</span></a><div class="links"><a href="/work">Work</a><a href="/services">Services</a><a href="/#about">About</a><a href="mailto:${EMAIL}">Contact</a></div></nav>`;

const footerHtml = (links) => `<footer class="wrap"><p><b>Raghav Raj Sobti</b> · BluePolaroid · Cinematographer, director &amp; editor · Mumbai, India<br>
<a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="https://wa.me/${WA}">${PHONE}</a> · <a href="https://www.instagram.com/bluepolaroid05/">Instagram</a> · <a href="https://www.youtube.com/@bluepolaroid05">YouTube</a></p>
<p>Services: ${links}</p></footer>`;

const svcLinks = PAGES.map((p) => `<a href="/services/${p.slug}">${esc(p.service)}</a>`).join(' · ');

function shell({ title, desc, path, body, ld }) {
  const url = `${SITE}${path}`;
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${url}">
<link rel="icon" href="/favicon.jpg" type="image/jpeg">
<meta name="theme-color" content="#0B0B0D">
<meta name="geo.region" content="IN-MH"><meta name="geo.placename" content="Mumbai">
<meta property="og:type" content="website"><meta property="og:site_name" content="BluePolaroid">
<meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/gallery/about.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600&display=swap" rel="stylesheet">
<style>${CSS}</style>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>${nav}<main class="wrap">${body}</main>${footerHtml(svcLinks)}</body>
</html>`;
}

const person = { '@type': 'Person', '@id': `${SITE}/#person`, name: 'Raghav Raj Sobti', url: `${SITE}/` };
const area = [{ '@type': 'City', name: 'Mumbai' }, { '@type': 'Country', name: 'India' }];
// Remote-editing pages serve clients anywhere.
const worldArea = [{ '@type': 'Place', name: 'Worldwide' }, ...['India', 'United States', 'United Kingdom', 'Canada', 'Australia', 'United Arab Emirates', 'Germany', 'Singapore'].map((name) => ({ '@type': 'Country', name }))];

function servicePage(p) {
  const path = `/services/${p.slug}`;
  const wa = `https://wa.me/${WA}?text=${encodeURIComponent(p.wa)}`;
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(p.service + ' enquiry')}`;
  const cards = p.work.map((k) => W[k]).map((w) => `<a class="card" href="${w.url}" target="_blank" rel="noopener"><img src="${w.img}" alt="${esc(w.t)} — ${esc(w.r)}" loading="lazy" width="440" height="275"><div><b>${esc(w.t)}</b><small>${esc(w.r)}</small></div></a>`).join('');
  const body = `
<p class="kicker">${esc(p.kicker)}</p>
<h1>${esc(p.h1)}</h1>
<p class="lead">${esc(p.intro)}</p>
<div class="cta"><a class="btn p" href="${wa}">WhatsApp for a quote</a><a class="btn" href="${mail}">Email your brief</a></div>
<h2>What I do</h2>
<ul class="offers">${p.offers.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
<h2>Selected work</h2>
<div class="grid">${cards}</div>
<h2>How it works</h2>
<ol class="steps">${p.process.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
<h2>Questions</h2>
${p.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
<h2>Start a project</h2>
<p class="lead">Send the date, place and what you need, and I’ll come back with a quote.</p>
<div class="cta"><a class="btn p" href="${wa}">WhatsApp ${PHONE}</a><a class="btn" href="${mail}">${EMAIL}</a></div>`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', '@id': `${SITE}${path}#service`, name: p.service, serviceType: p.service, description: p.desc, provider: person, areaServed: p.area === 'world' ? worldArea : area, url: `${SITE}${path}`, ...(p.area === 'world' ? { availableChannel: { '@type': 'ServiceChannel', name: 'Remote / online delivery', serviceUrl: `${SITE}${path}` } } : {}) },
      { '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE}/services` },
        { '@type': 'ListItem', position: 3, name: p.service, item: `${SITE}${path}` },
      ] },
    ],
  };
  return { path, html: shell({ title: p.title, desc: p.desc, path, body, ld }) };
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
        hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Video services', itemListElement: PAGES.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.service, url: `${SITE}/services/${p.slug}` } })) } },
    ],
  };
  return { path, html: shell({ title, desc, path, body, ld }) };
}

if (!existsSync(OUT)) throw new Error('dist/ missing — run vite build first');
const pages = [hubPage(), ...PAGES.map(servicePage)];
for (const { path, html } of pages) {
  const dir = join(OUT, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
}

// Add the pages to the sitemap copied into dist/.
const smPath = join(OUT, 'sitemap.xml');
let sm = readFileSync(smPath, 'utf8');
const today = new Date().toISOString().slice(0, 10);
const entries = pages
  .filter(({ path }) => !sm.includes(`${SITE}${path}<`))
  .map(({ path }) => `  <url>\n    <loc>${SITE}${path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${path === '/services' ? '0.9' : '0.8'}</priority>\n  </url>`)
  .join('\n');
if (entries) sm = sm.replace('</urlset>', `${entries}\n</urlset>`);
writeFileSync(smPath, sm);
console.log(`service pages: ${pages.length} written`);
// ---------------------------------------------------------------------------
// Crawlable fallbacks for the React routes "/" and "/work": the real content is
// placed inside #root so search engines see text and links even before JS runs.
// React replaces it on load, so visitors never see this markup.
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
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(desc)}$2`);
const workList = (list) =>
  `<ul>${list.map((w) => `<li><a href="${esc(w.url)}">${esc(w.title)}</a> — ${esc(w.role)}, ${w.year}. ${esc(w.description)}</li>`).join('')}</ul>`;
const svcList = `<ul>${PAGES.map((p) => `<li><a href="/services/${p.slug}">${esc(p.service)}</a>: ${esc(p.desc)}</li>`).join('')}</ul>`;
const fallback = (inner) => `<div id="root"><div class="seo-fallback">${inner}</div></div>`;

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
const workHtml = setHead(tpl, { title: workTitle, desc: workDesc, path: '/work' })
  .replace('</head>', `<script type="application/ld+json">${JSON.stringify(workLd)}</script>\n</head>`)
  .replace('<div id="root"></div>', fallback(`<h1>Work — Raghav Raj Sobti</h1><p>${esc(workDesc)}</p>${workList(works)}`));
mkdirSync(join(OUT, 'work'), { recursive: true });
writeFileSync(join(OUT, 'work', 'index.html'), workHtml);
console.log(`seo fallbacks: home + work (${works.length} works)`);

