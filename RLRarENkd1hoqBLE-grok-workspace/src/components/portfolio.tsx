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

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${visible ? "reveal-in" : ""} ${className}`}>{children}</div>;
}

/* Intro: a warm light sweeps across the name, like a lighting pass turning on. */

/* Signature coral motif (Found at Sea reference), drawn simply. */
function Coral({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M24 44c0-6-1-9-4-13-2.4-3.2-6-4.6-6-8.4 0-2 1.6-3.6 3.6-3.6 2.7 0 4 2.2 5.4 4.4.6-4.6-.4-9.4 2-13.4C26.2 7.6 28.4 6 30.4 7c1.9 1 2.2 3.4 1.4 5.6-1.2 3.2-2.8 5.4-2.6 9.2 1.6-2.4 3.4-4.8 6.2-4.8 2 0 3.6 1.6 3.6 3.6 0 3.8-3.6 5.2-6 8.4-3 4-4 7-4 13h-5Z" />
    </svg>
  );
}

/* Organic wave divider between section colours (Low Tide reference). */
function Wave({ from, to }: { from: string; to: string }) {
  return (
    <div aria-hidden="true" style={{ background: from }} className="-mb-px leading-[0]">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-[54px] w-full sm:h-[84px]">
        <path d="M0 52 C 180 96, 360 8, 560 34 C 760 60, 900 96, 1100 62 C 1250 37, 1360 22, 1440 40 L1440 90 L0 90 Z" fill={to} />
      </svg>
    </div>
  );
}

function Intro({ done }: { done: () => void }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { done(); return; }
    const t = window.setTimeout(done, 1650);
    const skip = () => done();
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    return () => { window.clearTimeout(t); window.removeEventListener("pointerdown", skip); window.removeEventListener("keydown", skip); };
  }, [done]);
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-inner">
        <p className="intro-name">
          <span>Alex</span> <span>del</span> <span>Pino</span>
          <span className="intro-sweep" />
        </p>
        <p className="intro-sub">Lighting &amp; Compositing Artist · Barcelona</p>
      </div>
    </div>
  );
}

function ReelPlayer() {
  const [playing, setPlaying] = useState(false);
  return (
    <figure>
      <div className="relative aspect-video w-full overflow-hidden rounded-[2rem] bg-[#08374c]">
        {playing ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${REEL_ID}?autoplay=1&rel=0`}
            title="Alex del Pino — Lighting & Compositing Reel"
            allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen loading="lazy"
            className="absolute inset-0 h-full w-full" />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label="Play the lighting and compositing reel"
            className="group absolute inset-0 h-full w-full cursor-pointer">
            <img src="/images/aticInteriorLighting.png" alt="" width={1280} height={720} loading="lazy" decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f2eade] text-xl text-[#0b445b] shadow-xl transition-transform duration-300 group-hover:scale-110">▶</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4 flex flex-wrap justify-between gap-2 text-sm text-[#bcd3da]">
        <span>Lighting &amp; Compositing Reel</span>
        <a href={REEL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#f2eade] hover:underline">Open in YouTube ↗</a>
      </figcaption>
    </figure>
  );
}

function ProjectDetail({ project, index, onClose, onOpen }: {
  project: Project; index: number; onClose: () => void; onOpen: (id: string) => void;
}) {
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return (
    <main className="mx-auto w-full max-w-5xl px-6 pt-14 pb-28 sm:px-10 sm:pt-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button type="button" onClick={onClose} className="btn px-5 py-2.5 text-sm">← Selected work</button>
        <p className="kicker">{index + 1} / {projects.length}</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => onOpen(prev.id)} aria-label={`Previous project: ${prev.title}`} className="btn px-5 py-2.5 text-sm">← Prev</button>
          <button type="button" onClick={() => onOpen(next.id)} aria-label={`Next project: ${next.title}`} className="btn px-5 py-2.5 text-sm">Next →</button>
        </div>
      </div>
      <p className="kicker mt-16">{project.kind} · {project.year}</p>
      <h1 className="mt-3 text-5xl leading-[1.02] sm:text-7xl">{project.title}</h1>
      <p className="mt-4 text-lg text-muted">My role: <span className="font-semibold text-ink">{project.role}</span></p>
      <figure className="mt-12">
        <img src={project.image} alt={project.imageAlt} width={1600} height={1000} decoding="async"
          style={{ objectPosition: project.imagePosition }}
          className="aspect-[16/10] w-full rounded-2xl object-cover" />
        {project.note ? <figcaption className="mt-4 text-sm text-muted">{project.note}</figcaption> : null}
      </figure>
      <p className="mt-14 max-w-2xl text-2xl leading-relaxed">{project.blurb}</p>
      <h2 className="kicker mt-14">What I did on it</h2>
      <ul className="mt-2 max-w-2xl">
        {project.details.map((d, i) => (
          <li key={d} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-5 text-lg leading-relaxed text-muted">
            <span className="font-display text-2xl italic text-accent">{i + 1}.</span><span>{d}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-muted">Tools: {project.tools.join(" · ")}</p>
      <a href={project.artstationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8 px-7 py-3">View on ArtStation ↗</a>
      <nav aria-label="More projects" className="hairline mt-20 flex flex-wrap items-center justify-between gap-3 pt-10">
        <button type="button" onClick={() => onOpen(prev.id)} className="btn px-6 py-3 text-sm">← {prev.title}</button>
        <button type="button" onClick={() => onOpen(next.id)} className="btn px-6 py-3 text-sm">{next.title} →</button>
      </nav>
    </main>
  );
}

export function Portfolio() {
  const [intro, setIntro] = useState(true);
  const [openId, setOpenId] = useState<string | null>(null);
  const [preview, setPreview] = useState(0);
  const openIndex = projects.findIndex((p) => p.id === openId);
  const openProject = (id: string) => { setOpenId(id); window.history.replaceState(null, "", `#project-${id}`); window.scrollTo({ top: 0 }); };
  const closeProject = () => { setOpenId(null); window.history.replaceState(null, "", "#work"); window.setTimeout(() => document.getElementById("work")?.scrollIntoView(), 50); };

  useEffect(() => {
    const fromHash = () => { const id = window.location.hash.replace("#project-", ""); if (projects.some((p) => p.id === id)) { setOpenId(id); setIntro(false); } };
    fromHash(); window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);
  useEffect(() => {
    if (openIndex < 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeProject();
      if (e.key === "ArrowRight") openProject(projects[(openIndex + 1) % projects.length].id);
      if (e.key === "ArrowLeft") openProject(projects[(openIndex - 1 + projects.length) % projects.length].id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div id="top" className="min-h-screen text-ink">
      {intro && openIndex < 0 ? <Intro done={() => setIntro(false)} /> : null}
      <header className="sticky top-0 z-40 bg-[#f2eade]/85 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-5 sm:px-10">
          <a href="#top" onClick={() => setOpenId(null)} className="flex items-center gap-2 text-[15px] font-semibold">
            <Coral className="h-6 w-6 text-accent" />
            <span>Alex del Pino<span className="text-accent">.</span></span>
            <span className="ml-3 hidden font-normal text-muted md:inline">Lighting &amp; Compositing Artist · Barcelona</span>
          </a>
          <nav aria-label="Page" className="flex items-center gap-6 text-sm font-semibold sm:gap-8">
            <a href="#work" onClick={() => setOpenId(null)} className="hover:text-accent">Work</a>
            <a href="#about" onClick={() => setOpenId(null)} className="hidden hover:text-accent sm:inline">About</a>
            <a href="#contact" onClick={() => setOpenId(null)} className="hover:text-accent">Contact</a>
            <a href="/cv.pdf" download="Alex_del_Pino_CV.pdf" className="hover:text-accent">CV ↓</a>
          </nav>
        </div>
      </header>

      {openIndex >= 0 ? (
        <ProjectDetail project={projects[openIndex]} index={openIndex} onClose={closeProject} onOpen={openProject} />
      ) : (
      <main>
        {/* Intro / tagline, Thomas-style: name, role, city, one line. */}
        <section className="contours"><div className="mx-auto w-full max-w-6xl px-6 sm:px-10 pt-20 pb-24 sm:pt-32 sm:pb-32">
          <Reveal>
            <p className="kicker">Alex del Pino · Lighting &amp; Compositing Artist · Barcelona</p>
            <h1 className="mt-6 max-w-4xl text-5xl leading-[1.04] sm:text-7xl">
              I light and composite <span className="italic-accent">animated worlds</span>.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
              Warm Mediterranean light, atmosphere and the final frame — I chase the feeling of late-afternoon sun and put it into animated shots. I lead the lighting on <em className="text-ink">Afloat</em> at
              La Salle, I&apos;m growing into Houdini FX, and I&apos;m looking for a
              <strong className="text-ink"> 150-hour internship in Barcelona</strong> — animation first.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#work" className="btn btn-primary px-7 py-3">Selected work</a>
              <a href="/cv.pdf" download="Alex_del_Pino_CV.pdf" className="btn px-7 py-3">Download CV</a>
            </div>
          </Reveal>
          </div>
        </section>

        {/* Selected work: calm list, preview on hover (desktop), image cards (mobile). */}
        <section id="work" className="scroll-mt-28"><div className="mx-auto w-full max-w-6xl px-6 sm:px-10 pb-24 sm:pb-32">
          <Reveal><h2 className="kicker">Selected work</h2></Reveal>
          <div className="mt-10 grid gap-14 lg:grid-cols-12">
            <ul className="lg:col-span-7">
              {projects.map((project, i) => (
                <li key={project.id} className="border-t border-line last:border-b">
                  <Reveal delay={i * 60}>
                    <button type="button" onClick={() => openProject(project.id)}
                      onMouseEnter={() => setPreview(i)} onFocus={() => setPreview(i)}
                      className="work-row group block w-full py-7 text-left sm:py-9">
                      <img src={project.image} alt={project.imageAlt} width={1200} height={750}
                        loading={i === 0 ? "eager" : "lazy"} decoding="async"
                        style={{ objectPosition: project.imagePosition }}
                        className="mb-6 aspect-[16/10] w-full rounded-[1.75rem] object-cover lg:hidden" />
                      <span className="flex items-baseline justify-between gap-6">
                        <span>
                          <span className="work-title block font-display text-3xl leading-tight sm:text-5xl">{project.title}</span>
                          <span className="mt-2 block text-[15px] text-muted">{project.kind} — {project.role}</span>
                        </span>
                        <span className="shrink-0 text-sm text-muted">{project.year.split("—")[0].trim()}
                          <span aria-hidden="true" className="work-arrow ml-3 inline-block text-accent">→</span>
                        </span>
                      </span>
                    </button>
                  </Reveal>
                </li>
              ))}
            </ul>
            <div className="relative hidden lg:col-span-5 lg:block" aria-hidden="true">
              <div className="sticky top-32">
                <div className="blob-mask relative aspect-[4/5] overflow-hidden bg-paper">
                  {projects.map((project, i) => (
                    <img key={project.id} src={project.image} alt="" width={1000} height={1250}
                      loading={i === 0 ? "eager" : "lazy"} decoding="async"
                      style={{ objectPosition: project.imagePosition }}
                      className={`preview-img absolute inset-0 h-full w-full object-cover ${preview === i ? "preview-on" : ""}`} />
                  ))}
                </div>
                <p className="mt-4 text-sm text-muted">{projects[preview].title} · {projects[preview].role}</p>
              </div>
            </div>
          </div>
          </div>
        </section>

        {/* Reel on deep sea teal, wave dividers in and out. */}
        <Wave from="#f2eade" to="#0b445b" />
        <section className="contours-dark bg-[#0b445b] text-[#f2eade]">
          <div className="mx-auto w-full max-w-6xl px-6 sm:px-10 py-20 sm:py-28">
          <Reveal>
            <h2 className="kicker kicker-light">Reel</h2>
            <div className="mt-10"><ReelPlayer /></div>
          </Reveal>
          </div>
        </section>
        <Wave from="#0b445b" to="#f7ddc9" />

        {/* About, short and human. */}
        <section id="about" className="scroll-mt-28 bg-[#f7ddc9]"><div className="mx-auto w-full max-w-6xl px-6 sm:px-10 py-20 sm:py-28">
          <Reveal>
            <h2 className="kicker">About</h2>
            <div className="mt-10 flex flex-col gap-10 sm:flex-row">
              <img src="/images/me.png" alt="Portrait of Alex del Pino Sempere" width={521} height={680}
                loading="lazy" decoding="async" className="blob-mask w-36 shrink-0 self-start object-cover object-top sm:w-44" />
              <div className="max-w-2xl">
                <p className="text-xl leading-relaxed">
                  Hi, I&apos;m Alex, a lighting &amp; compositing artist near Barcelona. I light animated
                  worlds and I&apos;m growing into Houdini FX — right now I lead the lighting on
                  <em> Afloat</em>, our final-degree short at La Salle. I care about how a shot
                  <em> feels</em>, and light is how I get there. Off the clock I&apos;m probably watching
                  films for the lighting as much as the story.
                </p>
                <p className="mt-6 leading-relaxed text-muted">
                  I&apos;m looking for a 150-hour internship in Barcelona — animation first, advertising
                  and games welcome too.
                </p>
                <p className="mt-6 text-sm text-muted">Maya · Houdini / Solaris · Nuke · Arnold · RenderMan · Karma · Blender</p>
              </div>
            </div>
          </Reveal>
          </div>
        </section>
        <Wave from="#f7ddc9" to="#f2eade" />

        {/* Contact, one clear ending. */}
        <section id="contact" className="contours scroll-mt-28"><div className="mx-auto w-full max-w-6xl px-6 sm:px-10 py-20 sm:py-28">
          <Reveal>
            <h2 className="kicker">Contact</h2>
            <p className="mt-8 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">
              Let&apos;s make the <span className="italic-accent">next shot</span> together.
            </p>
            <a href={`mailto:${EMAIL}`} className="mt-8 inline-block break-all text-xl font-semibold text-accent underline decoration-1 underline-offset-8 hover:text-ink sm:text-2xl">{EMAIL}</a>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold">
              <a href="/cv.pdf" download="Alex_del_Pino_CV.pdf" className="hover:text-accent">CV ↓</a>
              <a href={REEL} target="_blank" rel="noopener noreferrer" className="hover:text-accent">Reel ↗</a>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-accent">LinkedIn ↗</a>
              <a href={ARTSTATION} target="_blank" rel="noopener noreferrer" className="hover:text-accent">ArtStation ↗</a>
            </div>
          </Reveal>
          </div>
        </section>
      </main>
      )}

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-10 text-sm text-muted sm:px-10">
          <p className="flex items-center gap-2"><Coral className="h-5 w-5 text-accent" /> © 2026 Alex del Pino Sempere · @aldepix</p>
          <p className="font-display italic">I light animated worlds<span className="text-accent">.</span></p>
        </div>
      </footer>
    </div>
  );
}
