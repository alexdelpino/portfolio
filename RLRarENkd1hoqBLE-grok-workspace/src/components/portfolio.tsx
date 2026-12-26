import { useEffect, useRef, useState, type ReactNode } from "react";

const REEL_ID = "El22b4yI3Ik";
const REEL = `https://www.youtube.com/watch?v=${REEL_ID}`;
const EMAIL = "aldepix.art@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/aldepix/";
const ARTSTATION = "https://www.artstation.com/aldepix";

type Project = {
  id: string; title: string; kind: string; year: string; role: string;
  blurb: string; image: string; imageAlt: string; imagePosition: string;
  tools: string[]; details: string[]; note?: string; artstationUrl: string;
};

/* Order by image strength; Afloat is one project among equals, still a WIP colorscript. */
const projects: Project[] = [
  {
    id: "atic",
    artstationUrl: "https://www.artstation.com/aldepix",
    title: "Atic Interior Lighting",
    kind: "Lighting & compositing",
    year: "June 2025",
    role: "Set dressing, lighting, compositing",
    blurb:
      "An attic relit as a Coco-inspired interior: purple TV light against warm candlelight, matched to reference in Nuke.",
    image: "/images/aticInteriorLighting.png",
    imageAlt: "Attic interior lit by candles and purple television light, character with guitar seen from behind",
    imagePosition: "50% 50%",
    tools: ["Maya", "Arnold", "Nuke"],
    details: [
      "Set dressing and mood lighting, inspired by Coco.",
      "Purple TV bounce against warm candlelight.",
      "Glow, bloom and colour matched in Nuke.",
    ],
  },
  {
    id: "valsNocturn",
    artstationUrl: "https://www.artstation.com/aldepix",
    title: "El Vals Nocturn",
    kind: "Short film · La Salle",
    year: "January — June 2025",
    role: "Lighting & Environment",
    blurb:
      "Environment and scene lighting for a nocturnal short film: moonlight keys against warm practicals, finished in Nuke.",
    image: "/images/valsNocturn.png",
    imageAlt: "Close-up of a glossy blue violin under cool moonlight",
    imagePosition: "50% 45%",
    tools: ["Maya", "Arnold", "Nuke"],
    details: [
      "Lit interior and exterior night environments.",
      "Moonlight keys balanced with warm practicals.",
      "Final composites with haze and lens feel.",
    ],
  },
  {
    id: "matchMovie",
    artstationUrl: "https://www.artstation.com/aldepix",
    title: "Lighting Match Movie",
    kind: "Lighting & compositing",
    year: "January 2025",
    role: "Character lighting & compositing",
    blurb:
      "Character lighting and look development matched to a live-action film frame, finished with grain and halation in Nuke.",
    image: "/images/lightingMatchMovie.png",
    imageAlt: "Character portrait with teal rim light and magenta accents against a dark background",
    imagePosition: "46% 40%",
    tools: ["Maya", "Arnold", "Nuke"],
    details: [
      "Lighting and palette matched to a film frame.",
      "Skin SSS and rim ratios tuned to sit in the plate.",
      "Grain, halation and grade in Nuke.",
    ],
  },
  {
    id: "afloat",
    artstationUrl: "https://www.artstation.com/aldepix",
    title: "Afloat",
    kind: "Short film · La Salle",
    year: "September 2025 — present",
    role: "Lead Lighting Artist",
    blurb:
      "I lead the lighting: colorscript, character and environment light, and the pipeline the team renders and composites from.",
    image: "/images/afloat.png",
    imageAlt: "Afloat colorscript: Mia sitting on her bed, warm light falling across a violet bedroom",
    imagePosition: "82% 50%",
    tools: ["Maya", "Houdini / Solaris", "USD", "Nuke"],
    details: [
      "Colorscript and overall lighting direction.",
      "Solaris/USD assembly and master lighting rigs.",
      "Nuke templates unifying atmosphere and grade.",
    ],
    note: "In production at La Salle. Premiere planned for September 2027 at Phenomena Experience. Still shown: colorscript, work in progress.",
  },
  {
    id: "bipBob",
    artstationUrl: "https://www.artstation.com/aldepix",
    title: "Bip Bob Splash",
    kind: "Teaser · La Salle",
    year: "May — June 2024",
    role: "VFX / FX",
    blurb:
      "Liquid simulation for a cocktail bar teaser in Blender, integrated and composited into the final shots.",
    image: "/images/bipBobSplash.png",
    imageAlt: "Bip Bob, a white robot bartender with a bow tie, hands raised in a bar",
    imagePosition: "50% 78%",
    tools: ["Blender", "Nuke"],
    details: [
      "Cocktail splash fluid simulations in Blender.",
      "Glass and liquid shaders under bar lighting.",
      "Passes composited for highlights and clarity.",
    ],
  },
  {
    id: "destiFinal",
    artstationUrl: "https://www.artstation.com/aldepix",
    title: "El Destí Final",
    kind: "Teaser · La Salle",
    year: "September 2024 — January 2025",
    role: "3D Generalist / VFX",
    blurb:
      "Scene assembly, lighting and compositing across departments, developing the painterly final look of the teaser.",
    image: "/images/destiFinal.png",
    imageAlt: "A figure standing before a wall of painterly panels, one of them burning",
    imagePosition: "55% 45%",
    tools: ["Maya", "Houdini", "Nuke"],
    details: [
      "Multi-department assets assembled into render layers.",
      "Painterly shading and comp treatment in Nuke.",
      "FX integrated into the final shots.",
    ],
  },
];

/* ============================================================
   App-like portfolio. Design guide (applied religiously):
   Palette 70/30/10 — 70 beige cream, 30 coffee brown panels,
   10 soft sky blue accent. No pure black / white.
   Spacing scale: 4 8 12 16 24 32 48 64. Radius: 12 / 20 / 28 / pill.
   Type: Gloock display, Bricolage Grotesque body, Spline mono labels.
   Screens: 01 Hello → 02 Work → 03 Proof → 04 About → 05 Contact.
   ============================================================ */

const SECTIONS = [
  { id: "hello", n: "01", label: "Hello" },
  { id: "work", n: "02", label: "Work" },
  { id: "proof", n: "03", label: "Reel & skills" },
  { id: "about", n: "04", label: "About" },
  { id: "contact", n: "05", label: "Contact" },
] as const;

const SKILLS: [string, number][] = [
  ["Maya · Arnold", 9], ["Nuke", 8], ["Houdini · Karma", 7],
  ["Blender", 7], ["RenderMan", 6], ["Substance Painter", 5],
];

function ReelPlayer() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="reel">
      {playing ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${REEL_ID}?autoplay=1&rel=0`}
          title="Alex del Pino — Lighting & Compositing Reel"
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label="Play the reel" className="reel-play">
          <img src="/images/aticInteriorLighting.png" alt="" width={1280} height={720} loading="lazy" decoding="async" />
          <span className="play-dot" aria-hidden="true">▶</span>
          <span className="reel-cap">Lighting &amp; Compositing Reel · Watch</span>
        </button>
      )}
    </div>
  );
}

function ProjectOverlay({ project, index, onClose, onOpen }: {
  project: Project; index: number; onClose: () => void; onOpen: (id: string) => void;
}) {
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={project.title}>
      <div className="overlay-card">
        <button type="button" className="overlay-close" onClick={onClose} aria-label="Close project">✕</button>
        <img src={project.image} alt={project.imageAlt} style={{ objectPosition: project.imagePosition }} className="overlay-img" />
        <div className="overlay-body">
          <p className="kicker">{project.kind} · {project.year}</p>
          <h3>{project.title}</h3>
          <p className="overlay-role">{project.role}</p>
          <p>{project.blurb}</p>
          <ul>{project.details.map((d) => <li key={d}>✓ {d}</li>)}</ul>
          {project.note ? <p className="overlay-note">{project.note}</p> : null}
          <div className="chip-row">{project.tools.map((t) => <span key={t} className="chip">{t}</span>)}</div>
          <div className="overlay-actions">
            <a className="btn btn-primary" href={project.artstationUrl} target="_blank" rel="noopener noreferrer">View on ArtStation ↗</a>
            <button type="button" className="btn" onClick={() => onOpen(prev.id)}>← {prev.title}</button>
            <button type="button" className="btn" onClick={() => onOpen(next.id)}>{next.title} →</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Portfolio() {
  const [page, setPage] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const [intro, setIntro] = useState(true);
  const touchX = useRef<number | null>(null);
  const openIndex = projects.findIndex((p) => p.id === openId);

  const go = (i: number) => setPage(Math.min(SECTIONS.length - 1, Math.max(0, i)));

  useEffect(() => {
    const t = window.setTimeout(() => setIntro(false), 1900);
    const m = window.location.hash.match(/^#project-(.+)$/);
    if (m && projects.some((p) => p.id === m[1])) { setOpenId(m[1]); setPage(1); }
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (openId) {
        if (e.key === "Escape") setOpenId(null);
        if (e.key === "ArrowRight") setOpenId(projects[(openIndex + 1) % projects.length].id);
        if (e.key === "ArrowLeft") setOpenId(projects[(openIndex - 1 + projects.length) % projects.length].id);
        return;
      }
      if (e.key === "ArrowRight" || e.key === "PageDown") go(page + 1);
      if (e.key === "ArrowLeft" || e.key === "PageUp") go(page - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [page, openId, openIndex]);

  const openProject = (id: string) => { setOpenId(id); window.history.replaceState(null, "", `#project-${id}`); };
  const closeProject = () => { setOpenId(null); window.history.replaceState(null, "", window.location.pathname); };

  return (
    <div className="app"
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null || openId) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 56) go(page + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}>
      {intro ? (
        <div className="intro" aria-hidden="true" onClick={() => setIntro(false)}>
          <p className="kicker kicker-sky">Alex del Pino · Barcelona</p>
          <p className="intro-title"><span>Warm light.</span><br /><span>Animated worlds.</span><span className="intro-sweep" /></p>
        </div>
      ) : null}

      <header className="topbar">
        <button type="button" className="brand" onClick={() => go(0)}>Alex del Pino<span className="brand-dot">.</span></button>
        <nav aria-label="Sections" className="menu">
          {SECTIONS.map((s, i) => (
            <button key={s.id} type="button" onClick={() => go(i)} aria-current={page === i ? "page" : undefined}
              className={page === i ? "menu-item active" : "menu-item"}>
              <span className="menu-n">{s.n}</span> {s.label}
            </button>
          ))}
        </nav>
        <a className="btn btn-small btn-primary" href="/cv.pdf" download>CV ↓</a>
      </header>

      <div className="progress" aria-hidden="true"><span style={{ width: `${((page + 1) / SECTIONS.length) * 100}%` }} /></div>

      <main className="track" style={{ transform: `translateX(-${page * 100}vw)` }}>
        {/* 01 HELLO — poster hero, cleaned anti-AI */}
        <section className="screen screen-hero" aria-label="Hello">
          <span className="corner corner-tl">Lighting</span>
          <span className="corner corner-tr">Compositing</span>
          <span className="corner corner-bl">Barcelona</span>
          <span className="corner corner-br">Houdini FX</span>
          <div className="hero-inner">
            <p className="hero-headline">Lighting &amp; Compositing Artist <span>· growing into Houdini FX</span></p>
            <h1 className="hero-title">Alex<br />Del Pino</h1>
            <div className="hero-cards" role="list" aria-label="Projects">
              {projects.map((proj, i) => (
                <button key={proj.id} type="button" role="listitem" className={`hero-card hero-card-${i}`}
                  onClick={() => openProject(proj.id)} aria-label={`Open ${proj.title}`}>
                  <img src={proj.image} alt={proj.imageAlt} loading={i < 3 ? "eager" : "lazy"} decoding="async"
                    style={{ objectPosition: proj.imagePosition }} />
                  <span>{proj.title}</span>
                </button>
              ))}
            </div>
            <p className="hero-para">I light animated worlds and lead the lighting on <em>Afloat</em>, our final-degree short.
              Open to a 150-hour internship in Barcelona, animation first.</p>
            <div className="cta-row cta-center hero-cta">
              <button type="button" className="btn btn-hero-primary" onClick={() => go(1)}>See the work →</button>
              <button type="button" className="btn btn-hero-ghost" onClick={() => go(2)}>Watch the reel</button>
              <a className="btn btn-hero-ghost" href="/cv.pdf" download>CV ↓</a>
            </div>
          </div>
        </section>

        {/* 02 WORK — is he good? */}
        <section className="screen" aria-label="Work">
          <div className="screen-inner">
            <div className="screen-head">
              <p className="kicker">02 · Work — selected projects</p>
              <h2>Six shots, <em>lit by me.</em></h2>
              <p className="sub">Tap any project for the full story.</p>
            </div>
            <div className="work-grid">
              {projects.map((p, i) => (
                <button key={p.id} type="button" className="work-card" style={{ animationDelay: `${i * 70}ms` }}
                  onClick={() => openProject(p.id)} aria-label={`Open ${p.title}`}>
                  <img src={p.image} alt={p.imageAlt} loading="lazy" decoding="async" style={{ objectPosition: p.imagePosition }} />
                  <span className="work-meta"><strong>{p.title}</strong><small>{p.role} · {p.year}</small></span>
                  <span className="work-arrow" aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 03 PROOF — reel + skills + experience */}
        <section className="screen screen-brown" aria-label="Reel and skills">
          <div className="screen-inner">
            <div className="screen-head">
              <p className="kicker kicker-sky">03 · Proof — reel, skills, experience</p>
              <h2>Does it <em>fit?</em></h2>
            </div>
            <div className="proof-grid">
              <ReelPlayer />
              <div className="proof-side">
                <div className="skills">
                  {SKILLS.map(([name, v]) => (
                    <div key={name} className="skill"><span>{name}</span>
                      <span className="dots" aria-label={`${v} of 10`}>
                        {Array.from({ length: 10 }, (_, i) => <i key={i} className={i < v ? "on" : ""} />)}
                      </span></div>
                  ))}
                </div>
                <ul className="timeline">
                  <li><strong>2025 — now</strong> Lead Lighting Artist, <em>Afloat</em> (La Salle)</li>
                  <li><strong>2023 — 2027</strong> Animation &amp; VFX degree, La Salle URL</li>
                  <li><strong>2024 — 2025</strong> Shorts &amp; teasers: <em>El Vals Nocturn</em>, <em>Bip Bob</em>, <em>El Destí Final</em></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 04 ABOUT — a bit more about him, no scroll needed */}
        <section className="screen" aria-label="About">
          <div className="screen-inner about-grid">
            <div className="about-photo rise">
              <img src="/images/afloat.png" alt="Afloat colorscript, work in progress" loading="lazy" decoding="async" style={{ objectPosition: "82% 50%" }} />
              <p className="media-cap"><em>Afloat</em> colorscript · work in progress · premiere Sep 2027</p>
            </div>
            <div className="rise rise-2">
              <p className="kicker">04 · About — a bit more</p>
              <h2>Hello! I&rsquo;m <em>Alex.</em></h2>
              <p className="lead">I care about how a shot <em>feels</em> — and light is how I get there.
                Warm Mediterranean light is my reference: I chase the feeling of late-afternoon sun
                and put it into animated shots. Off the clock I&rsquo;m probably watching films
                for the lighting as much as the story.</p>
              <div className="fact-grid">
                <div><small>Based</small><strong>Barcelona area</strong></div>
                <div><small>Looking for</small><strong>150h internship, animation first</strong></div>
                <div><small>Focus</small><strong>Lighting &amp; compositing</strong></div>
                <div><small>Growing into</small><strong>Houdini FX</strong></div>
              </div>
            </div>
          </div>
        </section>

        {/* 05 CONTACT — strong final */}
        <section className="screen screen-brown contact-screen" aria-label="Contact">
          <div className="screen-inner contact-inner">
            <p className="kicker kicker-sky">05 · Contact</p>
            <h2 className="contact-title">Let&rsquo;s light<br /><em>the next shot.</em></h2>
            <p className="lead lead-light">Looking for a 150-hour internship in Barcelona, animation first.
              If my light fits your world, say hello.</p>
            <a className="btn btn-big" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <div className="cta-row cta-center">
              <a className="btn btn-ghost-light" href="/cv.pdf" download>Download CV ↓</a>
              <a className="btn btn-ghost-light" href={REEL} target="_blank" rel="noopener noreferrer">Reel ↗</a>
              <a className="btn btn-ghost-light" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a className="btn btn-ghost-light" href={ARTSTATION} target="_blank" rel="noopener noreferrer">ArtStation ↗</a>
            </div>
            <p className="footer-line">Alex del Pino · @aldepix · Lighting &amp; Compositing · Barcelona</p>
          </div>
        </section>
      </main>

      <footer className="bottombar">
        <button type="button" className="arrow" onClick={() => go(page - 1)} disabled={page === 0} aria-label="Previous section">←</button>
        <div className="dots-nav" role="tablist" aria-label="Section navigation">
          {SECTIONS.map((s, i) => (
            <button key={s.id} type="button" role="tab" aria-selected={page === i} aria-label={s.label}
              className={page === i ? "dot-nav active" : "dot-nav"} onClick={() => go(i)} />
          ))}
        </div>
        <span className="page-label">{SECTIONS[page].n} / 05 · {SECTIONS[page].label}{page < SECTIONS.length - 1 ? " · swipe or →" : ""}</span>
        <button type="button" className="arrow" onClick={() => go(page + 1)} disabled={page === SECTIONS.length - 1} aria-label="Next section">→</button>
      </footer>

      {openId && openIndex >= 0 ? (
        <ProjectOverlay project={projects[openIndex]} index={openIndex} onClose={closeProject} onOpen={openProject} />
      ) : null}
    </div>
  );
}
