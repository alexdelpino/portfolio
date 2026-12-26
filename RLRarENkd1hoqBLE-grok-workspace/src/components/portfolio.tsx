import { useEffect, useRef, useState } from "react";

const REEL_ID = "El22b4yI3Ik";
const REEL = `https://www.youtube.com/watch?v=${REEL_ID}`;
/* Drop a .mp4/.mov in /public and set this path to play the reel from GitHub instead of YouTube. */
const REEL_VIDEO_SRC = "";
const REEL_POSTER = "/images/aticInteriorLighting.png";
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

/* Traditional vertical portfolio: cream editorial + Apple clarity. */


const ACCENTS = ["#f0b35e","#6ec3df","#f28bb4","#b7a3f7","#7fd6c2","#f0835a"];
const DISCIPLINES = ["Lighting", "Compositing", "FX", "Modeling", "Texturing", "Pipeline"];
const TOOLS = ["Maya", "Arnold", "Houdini · Solaris · Karma", "Nuke", "Blender", "RenderMan", "Substance Painter", "USD"];

function Arrow({ dir = "ne" }: { dir?: "ne" | "down" | "right" }) {
  const d = dir === "down" ? "M12 4v14m0 0 6-6m-6 6-6-6" : dir === "right" ? "M4 12h14m0 0-6-6m6 6-6 6" : "M6 18 18 6m0 0H9m9 0v9";
  return (<svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>);
}

function ReelPlayer() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="reel">
      {REEL_VIDEO_SRC ? (
        <video src={REEL_VIDEO_SRC} poster={REEL_POSTER} controls playsInline preload="metadata" aria-label="Alex del Pino reel" />
      ) : playing ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${REEL_ID}?autoplay=1&rel=0`}
          title="Alex del Pino — Lighting & Compositing Reel"
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label="Play the reel" className="reel-play">
          <img src={REEL_POSTER} alt="" width={1280} height={720} loading="lazy" decoding="async" />
          <span className="play-dot" aria-hidden="true">▶</span>
          <span className="reel-cap">Reel · Watch</span>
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
  const [slide, setSlide] = useState(0);
  const slides = [
    { src: project.image, pos: project.imagePosition, cap: project.imageAlt, placeholder: false },
    { src: project.image, pos: "20% 20%", cap: "Placeholder — breakdown / detail frame to add", placeholder: true },
    { src: project.image, pos: "80% 80%", cap: "Placeholder — final frame / comp pass to add", placeholder: true },
  ];
  const cur = slides[slide];
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={project.title}>
      <button type="button" className="overlay-side overlay-side-l" onClick={() => onOpen(prev.id)} aria-label={`Previous project: ${prev.title}`}><span>←</span><small>{prev.title}</small></button>
      <div className="overlay-card">
        <button type="button" className="overlay-close" onClick={onClose} aria-label="Close project">✕</button>
        <div className="slideshow">
          <img key={slide} src={cur.src} alt={cur.cap} style={{ objectPosition: cur.pos }} className="overlay-img slide-in" />
          {cur.placeholder ? <span className="slide-tag">Placeholder</span> : null}
          <p className="slide-cap">{cur.cap}</p>
          <div className="slide-thumbs" role="tablist" aria-label="Project images">
            {slides.map((sl, i) => (
              <button key={i} type="button" role="tab" aria-selected={slide === i} className={slide === i ? "thumb on" : "thumb"}
                onClick={() => setSlide(i)} aria-label={`Image ${i + 1}`}>
                <img src={sl.src} alt="" style={{ objectPosition: sl.pos }} />
              </button>
            ))}
          </div>
        </div>
        <div className="overlay-body">
          <p className="kicker">{project.kind} · {project.year}</p>
          <h3>{project.title}</h3>
          <p className="overlay-role">{project.role}</p>
          <div className="overlay-cols">
            <div><h4>About this project</h4><p>{project.blurb}</p>{project.note ? <p className="overlay-note">{project.note}</p> : null}</div>
            <div><h4>What I did</h4><ul>{project.details.map((d) => <li key={d}>✓ {d}</li>)}</ul></div>
          </div>
          <div className="chip-row">{project.tools.map((t) => <span key={t} className="chip">{t}</span>)}</div>
          <div className="overlay-actions">
            <a className="btn btn-primary" href={project.artstationUrl} target="_blank" rel="noopener noreferrer">View on ArtStation <Arrow /></a>
          </div>
        </div>
      </div>
      <button type="button" className="overlay-side overlay-side-r" onClick={() => onOpen(next.id)} aria-label={`Next project: ${next.title}`}><span>→</span><small>{next.title}</small></button>
    </div>
  );
}

export function Portfolio() {
  const [openId, setOpenId] = useState<string | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const onHeroMove = (e: React.MouseEvent) => { const el = heroRef.current; if (!el) return; const r = el.getBoundingClientRect(); el.style.setProperty("--mx", `${e.clientX - r.left}px`); el.style.setProperty("--my", `${e.clientY - r.top}px`); };
  const openIndex = projects.findIndex((p) => p.id === openId);

  useEffect(() => {
    const m = window.location.hash.match(/^#project-(.+)$/);
    if (m && projects.some((p) => p.id === m[1])) setOpenId(m[1]);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!openId) return;
      if (e.key === "Escape") closeProject();
      if (e.key === "ArrowRight") setOpenId(projects[(openIndex + 1) % projects.length].id);
      if (e.key === "ArrowLeft") setOpenId(projects[(openIndex - 1 + projects.length) % projects.length].id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId, openIndex]);

  const openProject = (id: string) => { setOpenId(id); window.history.replaceState(null, "", `#project-${id}`); };
  const closeProject = () => { setOpenId(null); window.history.replaceState(null, "", window.location.pathname); };

  return (
    <div className="page">
      <header className="topbar">
        <a className="brand" href="#top">Alex del Pino <span className="brand-sub">Portfolio</span></a>
        <nav aria-label="Sections" className="menu">
          <a href="#work">Work</a><a href="#reel">Reel</a><a href="#about">About</a><a href="#contact">Contact</a>
        </nav>
        <a className="btn btn-small btn-header" href="/cv.pdf" download>Download CV</a>
      </header>

      <main id="top">
        {/* HERO — poster composition he loved, cleaned */}
        <section className="hero" ref={heroRef} onMouseMove={onHeroMove} aria-label="Alex del Pino, 3D and VFX artist">
          <div className="hero-cross" aria-hidden="true" />
          <span className="corner corner-tl">Lighting</span>
          <span className="corner corner-tr">Compositing</span>
          <span className="corner corner-bl">Barcelona</span>
          <span className="corner corner-br">FX · Pipeline</span>
          <div className="hero-inner">
            <p className="hero-headline">3D / VFX Artist <span>· Lighting &amp; Compositing at the center</span></p>
            <h1 className="hero-title">Alex<br />Del Pino</h1>
            <div className="hero-cards" role="list" aria-label="Projects">
              {projects.map((proj, i) => (
                <button key={proj.id} type="button" role="listitem" className="hero-card"
                  style={{ ["--accent" as string]: ACCENTS[i % ACCENTS.length], animationDelay: `${i * 0.45}s` }}
                  onClick={() => openProject(proj.id)} aria-label={`Open ${proj.title}`}>
                  <img src={proj.image} alt={proj.imageAlt} loading={i < 3 ? "eager" : "lazy"} decoding="async"
                    style={{ objectPosition: proj.imagePosition }} />
                  <span className="hero-card-meta"><small>{proj.kind}</small>{proj.title}</span>
                </button>
              ))}
            </div>
            <p className="hero-para">Lighting and compositing are my center, with FX, modeling, texturing and pipeline around them.
              I lead the lighting on <em>Afloat</em> and I&rsquo;m open to a 150-hour internship in Barcelona, animation first.</p>
            <div className="cta-row">
              <a className="btn btn-hero-primary" href="#work">See the work</a>
              <a className="btn btn-hero-ghost" href="#reel">Watch the reel</a>
              <a className="btn btn-hero-ghost" href="/cv.pdf" download>CV <Arrow dir="down" /></a>
            </div>
          </div>
        </section>

        {/* 01 WORK — familiar grid, images first */}
        <section id="work" className="section" aria-label="Work">
          <div className="wrap wrap-wide">
            <p className="kicker reveal">01 · Work</p>
            <h2 className="reveal">Six shots, <em>lit by me.</em></h2>
            <p className="sub reveal">Click any project to see what I did on it.</p>
            <div className="masonry">
              {projects.map((p, i) => (
                <button key={p.id} type="button" className={`work-card reveal reveal-${i % 3}`}
                  onClick={() => openProject(p.id)} aria-label={`Open ${p.title}`}>
                  <img src={p.image} alt={p.imageAlt} loading="lazy" decoding="async" style={{ objectPosition: p.imagePosition }} />
                  <span className="work-meta"><strong>{p.title}</strong><span className="work-role">{p.role}</span><span className="work-date">{p.year}</span></span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 02 REEL — one message, big image, two buttons (Apple) */}
        <section id="reel" className="section section-dark" aria-label="Reel and skills">
          <div className="wrap center">
            <p className="kicker kicker-sky reveal">02 · Reel</p>
            <h2 className="reveal">The reel. <em>One minute.</em></h2>
            <p className="sub sub-light reveal">Lighting and compositing, shot by shot.</p>
            <div className="reveal"><ReelPlayer /></div>
            <div className="cta-row reveal">
              <a className="btn btn-primary" href={REEL} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
              <a className="btn btn-ghost-light" href="/cv.pdf" download>Download CV</a>
            </div>
            <div className="proof-grid reveal">
              <div className="skills">
                <p className="proof-label">Disciplines</p>
                <ol className="discipline-list">{DISCIPLINES.map((d) => <li key={d}>{d}</li>)}</ol>
                <p className="proof-label">Tools</p>
                <div className="chip-row chip-row-dark">{TOOLS.map((t) => <span key={t} className="chip">{t}</span>)}</div>
              </div>
              <ul className="timeline">
                <li><strong>2025 — now</strong> Lead Lighting Artist, <em>Afloat</em> (La Salle)</li>
                <li><strong>2023 — 2027</strong> Animation &amp; VFX degree, La Salle URL</li>
                <li><strong>2024 — 2025</strong> Shorts &amp; teasers: <em>El Vals Nocturn</em>, <em>Bip Bob</em>, <em>El Destí Final</em></li>
              </ul>
            </div>
          </div>
        </section>

        {/* 03 ABOUT */}
        <section id="about" className="section" aria-label="About">
          <div className="wrap about-grid">
            <div className="about-photo reveal">
              <img src="/images/afloat.png" alt="Afloat colorscript, work in progress" loading="lazy" decoding="async" style={{ objectPosition: "82% 50%" }} />
              <p className="media-cap"><strong>Not my photo yet</strong> — <em>Afloat</em> colorscript, work in progress. My photo goes here soon.</p>
            </div>
            <div className="reveal">
              <p className="kicker">03 · About</p>
              <h2>Hello! I&rsquo;m <em>Alex.</em></h2>
              <p className="lead">I care about how a shot <em>feels</em> — and light is how I get there.
                Warm Mediterranean light is my reference: I chase the feeling of late-afternoon sun
                and put it into animated shots. Off the clock I&rsquo;m probably watching films
                for the lighting as much as the story.</p>
              <div className="fact-grid">
                <div><small>Based</small><strong>Barcelona area</strong></div>
                <div><small>Looking for</small><strong>150h internship, animation first</strong></div>
                <div><small>Center</small><strong>Lighting &amp; compositing</strong></div>
                <div><small>Also</small><strong>FX · Modeling · Texturing · Pipeline</strong></div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 CONTACT — strong final */}
        <section id="contact" className="section section-dark contact" aria-label="Contact">
          <div className="wrap center">
            <p className="kicker kicker-sky reveal">04 · Contact</p>
            <h2 className="contact-title reveal">Let&rsquo;s light<br /><em>the next shot.</em></h2>
            <p className="lead lead-light reveal">Looking for a 150-hour internship in Barcelona, animation first.
              If my light fits your world, say hello.</p>
            <a className="btn btn-big reveal" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <div className="cta-row reveal">
              <a className="btn btn-ghost-light" href="/cv.pdf" download>Download CV <Arrow dir="down" /></a>
              <a className="btn btn-ghost-light" href={REEL} target="_blank" rel="noopener noreferrer">Reel <Arrow /></a>
              <a className="btn btn-ghost-light" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a>
              <a className="btn btn-ghost-light" href={ARTSTATION} target="_blank" rel="noopener noreferrer">ArtStation <Arrow /></a>
            </div>
            <p className="footer-line">Alex del Pino · @aldepix · 3D / VFX · Lighting &amp; Compositing · Barcelona</p>
          </div>
        </section>
      </main>

      {openId && openIndex >= 0 ? (
        <ProjectOverlay key={openId} project={projects[openIndex]} index={openIndex} onClose={closeProject} onOpen={openProject} />
      ) : null}
    </div>
  );
}
