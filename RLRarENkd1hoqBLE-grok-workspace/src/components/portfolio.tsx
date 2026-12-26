import { useEffect, useRef, useState, type ReactNode } from "react";

const REEL_ID = "El22b4yI3Ik";
const REEL = `https://www.youtube.com/watch?v=${REEL_ID}`;
const EMAIL = "aldepix.art@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/aldepix/";
const ARTSTATION = "https://aldepix.artstation.com/";

type Project = {
  id: string;
  title: string;
  kind: string;
  year: string;
  role: string;
  blurb: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  tools: string[];
  details: string[];
  note?: string;
  /* Fill with the exact ArtStation project permalink when published. */
  artstationUrl: string;
};

/*
 * Order is deliberate, by image strength: the two lighting pieces that read
 * instantly first, then character work, Afloat as one project among equals
 * (its still is a WIP colorscript, so it is cropped to the character and
 * labelled honestly), and the softest still last.
 */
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



function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? "reveal-in" : ""} ${className}`}>{children}</div>;
}

/* hand-drawn marker strokes */
const Circle = () => (
  <svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
    <path d="M100 4 C 150 2, 196 12, 195 30 C 194 50, 140 58, 92 56 C 40 54, 4 46, 6 28 C 8 12, 60 4, 118 6" />
  </svg>
);
const Squiggle = () => (
  <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
    <path d="M3 8 C 40 3, 80 11, 118 6 C 150 2, 180 9, 197 5" />
  </svg>
);
const Arrow = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
    <path d="M4 4 C 24 26, 38 30, 52 30 M44 20 L53 30 L42 36" fill="none" stroke="#2456e6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function ReelPlayer() {
  const [playing, setPlaying] = useState(false);
  return (
    <figure>
      <div className="tape relative aspect-video w-full overflow-hidden border-2 border-[#f6f1e5]/80 bg-black shadow-[8px_8px_0_rgba(246,241,229,0.25)]">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${REEL_ID}?autoplay=1&rel=0`}
            title="Alex del Pino — Lighting & Compositing Reel"
            allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)}
            aria-label="Play the lighting and compositing reel"
            className="group absolute inset-0 h-full w-full cursor-pointer">
            <img src="/images/aticInteriorLighting.png" alt="" width={1920} height={810} fetchPriority="high"
              className="h-full w-full object-cover" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#1c1a16] bg-[#ffe45c] text-2xl text-[#1c1a16] shadow-[4px_4px_0_#1c1a16] transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110 sm:h-20 sm:w-20">
                ▶
              </span>
            </span>
            <span className="absolute bottom-4 left-5 font-hand text-2xl text-white [text-shadow:0_1px_8px_rgba(0,0,0,.8)]">
              the reel, 50 seconds →
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4 flex flex-wrap justify-between gap-2 text-sm text-[#cfc7b4]">
        <span>Lighting &amp; Compositing Reel · selected work 2025 — 2026</span>
        <a href={REEL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#ffe45c] hover:underline">
          Open in YouTube ↗
        </a>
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
    <main className="margin-line mx-auto w-full max-w-6xl px-8 pt-10 pb-20 sm:px-14 sm:pt-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button type="button" onClick={onClose} className="btn px-5 py-2.5">← All projects</button>
        <p className="font-hand text-2xl text-muted">page {index + 1} of {projects.length}</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => onOpen(prev.id)} aria-label={`Previous project: ${prev.title}`} className="btn px-5 py-2.5 text-sm">← Prev</button>
          <button type="button" onClick={() => onOpen(next.id)} aria-label={`Next project: ${next.title}`} className="btn px-5 py-2.5 text-sm">Next →</button>
        </div>
      </div>

      <p className="mt-14 text-sm font-bold tracking-[0.2em] text-accent uppercase">
        {String(index + 1).padStart(2, "0")} · {project.kind}
      </p>
      <h1 className="mt-3 text-5xl leading-[1.02] sm:text-7xl">{project.title}</h1>
      <p className="mt-4 text-lg text-muted">{project.year} · <span className="hl font-semibold text-ink">{project.role}</span></p>

      <figure className="tape mt-12">
        <div className="border border-[#e3dcc9] bg-paper p-2.5 shadow-[6px_8px_0_rgba(28,26,22,.14)]">
          <img src={project.image} alt={project.imageAlt} decoding="async"
            style={{ objectPosition: project.imagePosition }}
            className="aspect-[16/10] w-full object-cover" />
        </div>
        {project.note ? <figcaption className="mt-4 font-hand text-2xl text-muted">{project.note}</figcaption> : null}
      </figure>

      <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-2xl leading-relaxed">{project.blurb}</p>
          <h2 className="mt-12 text-sm font-bold tracking-[0.2em] uppercase">
            <span className="underlined">What I did<Squiggle /></span>
          </h2>
          <ul className="mt-6">
            {project.details.map((d, i) => (
              <li key={d} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-dashed border-line py-5 text-lg leading-relaxed text-muted">
                <span className="font-hand text-3xl leading-none text-accent">{i + 1}.</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
        <aside className="note-card p-7 lg:col-span-5">
          <p className="font-hand text-3xl">the facts ↓</p>
          <dl className="mt-4 space-y-3 text-[15px]">
            <div className="flex justify-between gap-6"><dt className="text-muted">Role</dt><dd className="text-right font-semibold">{project.role}</dd></div>
            <div className="flex justify-between gap-6 border-t border-dashed border-[#d8cf9e] pt-3"><dt className="text-muted">Kind</dt><dd className="text-right font-semibold">{project.kind}</dd></div>
            <div className="flex justify-between gap-6 border-t border-dashed border-[#d8cf9e] pt-3"><dt className="text-muted">When</dt><dd className="text-right font-semibold">{project.year}</dd></div>
            <div className="flex justify-between gap-6 border-t border-dashed border-[#d8cf9e] pt-3"><dt className="text-muted">Tools</dt><dd className="text-right font-semibold">{project.tools.join(" · ")}</dd></div>
          </dl>
          <a href={project.artstationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-7 flex w-full px-6 py-3">
            View on ArtStation ↗
          </a>
        </aside>
      </div>

      <nav aria-label="More projects" className="cutline mt-20 flex flex-wrap items-center justify-between gap-3 pt-10">
        <button type="button" onClick={() => onOpen(prev.id)} className="btn px-6 py-3">← {prev.title}</button>
        <button type="button" onClick={onClose} className="btn px-6 py-3">All projects</button>
        <button type="button" onClick={() => onOpen(next.id)} className="btn px-6 py-3">{next.title} →</button>
      </nav>
    </main>
  );
}

const facts = [
  ["Now", "Lead Lighting Artist on Afloat (La Salle)"],
  ["Base", "Barcelona area"],
  ["Looking for", "150-hour internship — animation first"],
  ["Also open to", "Advertising and games"],
];

const toolGroups = [
  ["Lighting & comp", "Maya · Arnold · RenderMan · Nuke"],
  ["Houdini", "Solaris · USD · Karma · FX"],
  ["Generalist", "Blender · Substance Painter"],
  ["Finish", "DaVinci Resolve · After Effects"],
];

export function Portfolio() {
  const [openId, setOpenId] = useState<string | null>(null);
  const openIndex = projects.findIndex((p) => p.id === openId);

  const openProject = (id: string) => {
    setOpenId(id);
    window.history.replaceState(null, "", `#project-${id}`);
    window.scrollTo({ top: 0 });
  };
  const closeProject = () => {
    setOpenId(null);
    window.history.replaceState(null, "", "#work");
    window.setTimeout(() => document.getElementById("work")?.scrollIntoView(), 50);
  };

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.replace("#project-", "");
      if (projects.some((p) => p.id === id)) setOpenId(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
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
      <header className="sticky top-0 z-40 border-b-2 border-ink bg-bg/95">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#top" onClick={() => setOpenId(null)} className="text-lg font-bold tracking-tight">
            Alex del Pino <span className="font-hand text-xl font-normal text-accent">· lighting notebook</span>
          </a>
          <nav aria-label="Page" className="flex items-center gap-5 text-sm font-semibold sm:gap-8">
            <a href="#work" onClick={() => setOpenId(null)} className="hover:text-accent hover:underline">Work</a>
            <a href="#about" onClick={() => setOpenId(null)} className="hidden hover:text-accent hover:underline sm:inline">About</a>
            <a href="#contact" onClick={() => setOpenId(null)} className="hover:text-accent hover:underline">Contact</a>
            <a href="/cv.pdf" download="Alex_del_Pino_CV.pdf" className="btn min-h-11 px-5 py-2 text-sm">CV ↓</a>
          </nav>
        </div>
      </header>

      {openIndex >= 0 ? (
        <ProjectDetail project={projects[openIndex]} index={openIndex} onClose={closeProject} onOpen={openProject} />
      ) : (
      <main className="w-full">
        {/* notebook cover */}
        <section className="margin-line relative overflow-hidden">
          <span aria-hidden="true" className="absolute top-16 right-[7%] hidden h-36 w-36 rounded-full border-[3px] border-accent/50 sm:block" style={{borderRadius:"48% 52% 55% 45%/52% 46% 54% 48%"}} />
          <span aria-hidden="true" className="absolute top-44 right-[17%] hidden h-16 w-16 rounded-full border-[3px] border-ink/30 sm:block" style={{borderRadius:"55% 45% 48% 52%/46% 54% 46% 54%"}} />
          <span aria-hidden="true" className="absolute top-28 left-[5%] hidden h-12 w-12 rounded-full border-[3px] border-[#d64541]/50 lg:block" style={{borderRadius:"46% 54% 52% 48%/54% 48% 52% 46%"}} />
          <div className="relative mx-auto w-full max-w-6xl px-8 pt-14 pb-16 sm:px-14 sm:pt-20">
            <p className="rise text-center font-hand text-3xl text-accent">Barcelona, 2026 — notes on light ↓</p>
            <h1 className="rise rise-2 mt-4 text-center text-[17vw] leading-[0.95] font-semibold sm:text-9xl">
              Alex<br />del Pino
            </h1>
            <p className="rise rise-2 mx-auto mt-8 max-w-3xl text-center text-3xl leading-snug font-semibold sm:text-5xl">
              <span className="circled">Lighting<Circle /></span> &amp; compositing artist,
              growing into <span className="hl">Houdini FX</span>.
            </p>
            <p className="rise rise-3 mx-auto mt-7 max-w-2xl text-center text-lg leading-relaxed text-muted">
              I light and composite animated worlds — mood, atmosphere and the final frame.
              Lead Lighting on <em className="text-ink">Afloat</em> at La Salle, now looking for a
              <strong className="text-ink"> 150-hour internship in Barcelona</strong>.
              Not a <span className="crossed">generalist</span> — lighting is the centre.
            </p>
            <div className="rise rise-4 relative mt-10 flex flex-wrap items-center justify-center gap-3.5">
              <a href="/cv.pdf" download="Alex_del_Pino_CV.pdf" className="btn btn-primary px-7 py-3">Download CV</a>
              <a href="#work" className="btn px-7 py-3">See the projects</a>
              <a href={ARTSTATION} target="_blank" rel="noopener noreferrer" className="btn px-6 py-3">ArtStation ↗</a>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn px-6 py-3">LinkedIn ↗</a>
              <span className="relative ml-1 hidden items-center gap-1 lg:flex">
                <Arrow className="h-9 w-14 -scale-y-100" />
                <span className="font-hand text-2xl text-accent">start here!</span>
              </span>
            </div>

            
            <div id="work" className="rise rise-4 card-row -mx-8 mt-14 flex snap-x gap-5 overflow-x-auto px-8 pt-6 pb-8 sm:-mx-14 sm:px-14">
              {projects.map((project, i) => (
                <a key={project.id} href={`#project-${project.id}`}
                  onClick={(e) => { e.preventDefault(); openProject(project.id); }}
                  className="group w-44 shrink-0 snap-start sm:w-52"
                  style={{ marginTop: `${[0,26,10,34,14,28][i]}px` }}>
                  <span className="polaroid tape block" style={{ transform: `rotate(${i % 2 === 0 ? -1.6 : 1.4}deg)` }}>
                    <img src={project.image} alt={project.imageAlt} loading={i<3?"eager":"lazy"} decoding="async" draggable={false}
                      style={{ objectPosition: project.imagePosition }}
                      className="aspect-[3/4] w-full object-cover" />
                    <span className="mt-2.5 flex items-baseline justify-between px-1 pb-1">
                      <span className="font-hand text-2xl leading-none">{project.title}</span>
                      <span className="text-xs font-bold text-accent">{String(i+1).padStart(2,"0")}</span>
                    </span>
                  </span>
                </a>
              ))}
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-7 border-t-2 border-ink pt-8 text-sm sm:grid-cols-4">
              <div><dt className="font-hand text-2xl text-accent">currently</dt><dd className="mt-0.5 font-semibold">Lead Lighting, Afloat</dd></div>
              <div><dt className="font-hand text-2xl text-accent">looking for</dt><dd className="mt-0.5 font-semibold">150-hour internship</dd></div>
              <div><dt className="font-hand text-2xl text-accent">based in</dt><dd className="mt-0.5 font-semibold">Barcelona area</dd></div>
              <div><dt className="font-hand text-2xl text-accent">first choice</dt><dd className="mt-0.5 font-semibold">Animation, then advertising</dd></div>
            </dl>
          </div>
        </section>

        <div className="margin-line mx-auto w-full max-w-6xl px-8 sm:px-14">
          <section className="scroll-mt-24 py-16 sm:py-24">
            <Reveal>
              <p className="font-hand text-3xl text-accent">01 — the projects, explained</p>
              <h2 className="mt-2 text-5xl sm:text-7xl">What each one <span className="underlined">is<Squiggle /></span></h2>
            </Reveal>
            <div className="mt-16 space-y-20">
              {projects.map((project, i) => (
                <Reveal key={project.id}>
                  <article className={`grid items-center gap-8 md:grid-cols-12 ${i % 2 ? "" : ""}`}>
                    <a href={`#project-${project.id}`} onClick={(e) => { e.preventDefault(); openProject(project.id); }}
                      className={`group block md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
                      <span className="polaroid tape block" style={{ transform: `rotate(${i % 2 ? 1 : -1}deg)` }}>
                        <span className="block overflow-hidden">
                          <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async"
                            style={{ objectPosition: ["20% 80%","80% 20%","15% 15%","30% 70%","70% 30%","85% 75%"][i], transform: "scale(1.65)" }}
                            className="aspect-[16/10] w-full object-cover" />
                        </span>
                        <span className="mt-2.5 block px-1 pb-1 font-hand text-2xl leading-none text-muted">detail crop — full frame inside →</span>
                      </span>
                    </a>
                    <div className={`md:col-span-5 ${i % 2 ? "md:order-1" : ""}`}>
                      <p className="text-sm font-bold tracking-[0.2em] text-accent uppercase">{String(i+1).padStart(2,"0")} · {project.kind} · {project.year}</p>
                      <h3 className="mt-2 text-4xl sm:text-5xl">{project.title}</h3>
                      <p className="mt-3 font-semibold"><span className="hl">{project.role}</span></p>
                      <p className="mt-4 leading-relaxed text-muted">{project.blurb}</p>
                      <ul className="mt-5 space-y-2 text-[15px] text-muted">
                        {project.details.map((d) => (
                          <li key={d} className="flex gap-2"><span className="font-hand text-2xl leading-none text-accent">✓</span><span>{d}</span></li>
                        ))}
                      </ul>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <a href={`#project-${project.id}`} onClick={(e) => { e.preventDefault(); openProject(project.id); }} className="btn px-6 py-2.5 text-sm">Open project →</a>
                        <a href={project.artstationUrl} target="_blank" rel="noopener noreferrer" className="btn px-6 py-2.5 text-sm">ArtStation ↗</a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

</div>
        {/* cinema: the reel */}
        <section className="cinema">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-4xl sm:text-6xl">The reel</h2>
              <p className="font-hand text-3xl text-[#ffe45c]">lights off for this bit</p>
            </div>
            <div className="mt-10"><ReelPlayer /></div>
          </div>
        </section>

        <div className="margin-line mx-auto w-full max-w-6xl px-8 sm:px-14">
          <section id="about" className="cutline scroll-mt-24 py-16 sm:py-24">
            <Reveal>
              <p className="font-hand text-3xl text-accent">02 — about me, briefly</p>
              <h2 className="mt-2 text-5xl leading-[1.02] sm:text-7xl">Behind<br />the light</h2>
            </Reveal>

            <div className="mt-14 grid items-start gap-12 md:grid-cols-12">
              <Reveal className="md:col-span-5">
                <figure className="md:sticky md:top-28">
                  <div className="polaroid tape" style={{ transform: "rotate(-1.4deg)" }}>
                    <img src="/images/me.png" alt="Portrait of Alex del Pino Sempere" width={521} height={680} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover object-top" />
                    <figcaption className="mt-3 flex items-baseline justify-between px-1 pb-1">
                      <span className="font-hand text-3xl">that&apos;s me</span>
                      <span className="text-sm text-muted">Barcelona area</span>
                    </figcaption>
                  </div>
                  <dl className="mt-8">
                    {facts.map(([k, v]) => (
                      <div key={k} className="grid gap-0.5 border-b border-dashed border-line py-3.5">
                        <dt className="font-hand text-2xl leading-none text-accent">{k}</dt>
                        <dd className="font-semibold">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </figure>
              </Reveal>

              <div className="md:col-span-7">
                <Reveal>
                  <p className="text-2xl leading-snug sm:text-3xl">
                    I&apos;m a lighting &amp; compositing artist. I build the mood of a shot —
                    where the light falls, what it hides, and how the final frame feels.
                  </p>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                    At La Salle I lead the lighting direction on the short film <em className="text-ink">Afloat</em>:
                    colorscript, character and environment light, and the Solaris/USD pipeline
                    the team renders and composites from. Around that centre sits a generalist
                    3D base, and a growing specialism in Houdini FX.
                  </p>
                </Reveal>

                <Reveal>
                  <div className="mt-14">
                    {[
                      ["1", "Light", "Mood, atmosphere and story, lit in Maya and Houdini/Solaris with Arnold, RenderMan and Karma."],
                      ["2", "Composite", "The final image in Nuke: integration, grain, glow and grade, matched to reference."],
                      ["3", "Grow into FX", "Simulations in Houdini, lit and composited by the same hand that made them."],
                    ].map(([n, t, d]) => (
                      <div key={n} className="grid gap-2 border-b border-dashed border-line py-7 sm:grid-cols-[3rem_11rem_1fr] sm:gap-6">
                        <span className="font-hand text-4xl leading-none text-accent">{n}.</span>
                        <h3 className="text-2xl">{t}</h3>
                        <p className="leading-relaxed text-muted">{d}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>

                <Reveal>
                  <h3 className="mt-14 font-hand text-3xl text-accent">tools I actually use</h3>
                  <dl className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                    {toolGroups.map(([k, v]) => (
                      <div key={k} className="border-t-2 border-ink pt-4">
                        <dt className="font-bold">{k}</dt>
                        <dd className="mt-1 text-muted">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-10 text-sm text-muted">Catalan and Spanish, native. English for technical communication in production.</p>
                </Reveal>
              </div>
            </div>
          </section>

          <section id="contact" className="cutline scroll-mt-24 py-16 sm:py-24">
            <Reveal>
              <p className="font-hand text-3xl text-accent">03 — last page, say hello</p>
              <h2 className="mt-2 max-w-3xl text-5xl leading-[1.02] sm:text-7xl">
                Let&apos;s make the <span className="hl">next shot</span> together.
              </h2>
              <p className="mt-6 max-w-xl text-lg text-muted">
                Available for a 150-hour internship in lighting &amp; compositing, in Barcelona.
              </p>
              <a href={`mailto:${EMAIL}`} className="mt-9 inline-block break-all text-2xl font-bold text-accent underline decoration-wavy decoration-2 underline-offset-8 hover:text-ink sm:text-4xl">
                {EMAIL}
              </a>
              <nav aria-label="Profiles and documents" className="mt-14 border-t-2 border-ink">
                {[
                  ["Download CV", "/cv.pdf", "PDF ↓"],
                  ["Watch the reel", REEL, "YouTube ↗"],
                  ["LinkedIn", LINKEDIN, "in/aldepix ↗"],
                  ["ArtStation", ARTSTATION, "aldepix ↗"],
                ].map(([label, href, hint], i) => (
                  <a key={label} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : { download: "Alex_del_Pino_CV.pdf" })}
                    className="group flex items-center justify-between gap-6 border-b border-dashed border-line py-5 hover:text-accent">
                    <span className="flex items-baseline gap-4">
                      <span className="font-hand text-3xl leading-none text-accent">{i + 1}.</span>
                      <span className="text-2xl font-semibold group-hover:underline sm:text-3xl">{label}</span>
                    </span>
                    <span className="shrink-0 text-sm font-semibold text-muted group-hover:text-accent">{hint}</span>
                  </a>
                ))}
              </nav>
            </Reveal>
          </section>
        </div>
      </main>
      )}

      <footer className="border-t-2 border-ink">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-muted sm:px-8">
          <p>© 2026 Alex del Pino Sempere</p>
          <p className="font-hand text-2xl text-accent">end of notebook — for now</p>
          <a href={`mailto:${EMAIL}`} className="font-semibold hover:text-ink">{EMAIL}</a>
        </div>
      </footer>
    </div>
  );
}
