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
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${visible ? "reveal-in" : ""} ${className}`}>
      {children}
    </div>
  );
}

function ReelPlayer() {
  const [playing, setPlaying] = useState(false);

  return (
    <figure>
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-bg-deep shadow-[0_24px_80px_-24px_rgb(0_0_0/0.7)] ring-1 ring-line">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${REEL_ID}?autoplay=1&rel=0`}
            title="Alex del Pino — Lighting & Compositing Reel"
            allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label="Play the lighting and compositing reel"
            className="group absolute inset-0 h-full w-full cursor-pointer"
          >
            <img
              src="/images/aticInteriorLighting.png"
              alt=""
              width={1920}
              height={810}
              fetchPriority="high"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-2xl text-white shadow-lg transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                ▶
              </span>
            </span>
            <span className="absolute right-5 bottom-5 left-5 flex flex-wrap items-baseline justify-between gap-2 text-left">
              <span className="font-display text-xl font-medium text-white sm:text-2xl">
                Lighting &amp; Compositing Reel
              </span>
              <span className="text-sm text-white/80">Watch on YouTube ↗</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-sm text-muted">
        <span>Selected lighting and compositing work, 2025 — 2026</span>
        <a href={REEL} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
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
    <main className="mx-auto w-full max-w-6xl px-5 pt-10 pb-20 sm:px-8 sm:pt-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button type="button" onClick={onClose}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 py-2.5 font-medium transition-colors hover:border-accent hover:text-accent">
          ← All projects
        </button>
        <p className="text-sm text-muted tabular-nums">{index + 1} / {projects.length}</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => onOpen(prev.id)} aria-label={`Previous project: ${prev.title}`}
            className="inline-flex min-h-11 items-center rounded-full border border-line px-4 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent">← Prev</button>
          <button type="button" onClick={() => onOpen(next.id)} aria-label={`Next project: ${next.title}`}
            className="inline-flex min-h-11 items-center rounded-full border border-line px-4 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent">Next →</button>
        </div>
      </div>

      <p className="mt-12 text-sm font-semibold tracking-[0.25em] text-accent uppercase">
        {String(index + 1).padStart(2, "0")} — {project.kind}
      </p>
      <h1 className="mt-3 font-display text-5xl leading-[0.95] tracking-wide uppercase sm:text-7xl">{project.title}</h1>
      <p className="mt-4 text-muted">{project.year} · {project.role}</p>

      <figure className="mt-10">
        <img src={project.image} alt={project.imageAlt} decoding="async"
          style={{ objectPosition: project.imagePosition }}
          className="aspect-[16/10] w-full rounded-2xl object-cover ring-1 ring-line" />
        {project.note ? <figcaption className="mt-3 text-sm text-muted">{project.note}</figcaption> : null}
      </figure>

      <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-2xl leading-relaxed text-ink">{project.blurb}</p>
          <h2 className="mt-12 text-sm font-semibold tracking-[0.2em] text-muted uppercase">What I did</h2>
          <ul className="mt-5 border-t border-line">
            {project.details.map((d, i) => (
              <li key={d} className="grid grid-cols-[3rem_1fr] gap-3 border-b border-line py-5 text-lg leading-relaxed text-muted">
                <span className="font-display text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
        <aside className="rounded-2xl bg-surface p-6 ring-1 ring-line sm:p-8 lg:col-span-5">
          <dl className="space-y-4 text-sm">
            <div className="flex justify-between gap-6"><dt className="text-muted">Role</dt><dd className="text-right font-medium">{project.role}</dd></div>
            <div className="flex justify-between gap-6 border-t border-line pt-4"><dt className="text-muted">Kind</dt><dd className="text-right font-medium">{project.kind}</dd></div>
            <div className="flex justify-between gap-6 border-t border-line pt-4"><dt className="text-muted">When</dt><dd className="text-right font-medium">{project.year}</dd></div>
            <div className="flex justify-between gap-6 border-t border-line pt-4"><dt className="text-muted">Tools</dt><dd className="text-right font-medium">{project.tools.join(" · ")}</dd></div>
          </dl>
          <a href={project.artstationUrl} target="_blank" rel="noopener noreferrer"
            className="mt-8 flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-white transition-opacity hover:opacity-90">
            View on ArtStation ↗
          </a>
        </aside>
      </div>

      <nav aria-label="All projects" className="mt-20 border-t border-line pt-10">
        <h2 className="font-display text-3xl tracking-wide uppercase">Browse all projects</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {projects.map((p, i) => (
            <button key={p.id} type="button" onClick={() => onOpen(p.id)} aria-current={p.id === project.id || undefined}
              className="group text-left">
              <span className={`block overflow-hidden rounded-xl ring-2 ${p.id === project.id ? "ring-accent" : "ring-line"}`}>
                <img src={p.image} alt="" loading="lazy" decoding="async" style={{ objectPosition: p.imagePosition }}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </span>
              <span className={`mt-2 block text-sm font-medium ${p.id === project.id ? "text-accent" : "group-hover:text-accent"}`}>
                {String(i + 1).padStart(2, "0")} {p.title}{p.id === project.id ? " · Viewing" : ""}
              </span>
            </button>
          ))}
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <button type="button" onClick={() => onOpen(prev.id)}
            className="rounded-2xl border border-line p-6 text-left transition-colors hover:border-accent">
            <span className="text-sm text-muted">← Previous project</span>
            <span className="mt-2 block font-display text-2xl tracking-wide uppercase">{prev.title}</span>
            <span className="mt-1 block text-sm text-muted">{prev.role} · {prev.year}</span>
          </button>
          <button type="button" onClick={() => onOpen(next.id)}
            className="rounded-2xl border border-line p-6 text-left transition-colors hover:border-accent sm:text-right">
            <span className="text-sm text-muted">Next project →</span>
            <span className="mt-2 block font-display text-2xl tracking-wide uppercase">{next.title}</span>
            <span className="mt-1 block text-sm text-muted">{next.role} · {next.year}</span>
          </button>
        </div>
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
  const rowRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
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
    <div id="top" className="min-h-screen bg-bg text-ink">
      <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" onClick={() => setOpenId(null)} className="font-display text-lg tracking-wide uppercase">Alex del Pino</a>
          <nav aria-label="Page" className="flex items-center gap-5 text-sm sm:gap-8">
            <a href="#work" onClick={() => setOpenId(null)} className="text-muted transition-colors hover:text-ink">Work</a>
            <a href="#about" onClick={() => setOpenId(null)} className="hidden text-muted transition-colors hover:text-ink sm:inline">About</a>
            <a href="#contact" onClick={() => setOpenId(null)} className="text-muted transition-colors hover:text-ink">Contact</a>
            <a href="/cv.pdf" download="Alex_del_Pino_CV.pdf" className="rounded-full bg-ink px-4 py-2 font-medium text-bg transition-opacity hover:opacity-85">CV ↓</a>
          </nav>
        </div>
      </header>

      {openIndex >= 0 ? (
        <ProjectDetail project={projects[openIndex]} index={openIndex} onClose={closeProject} onOpen={openProject} />
      ) : (
      <main className="w-full">
<section className="poster-glow relative overflow-hidden pt-10 pb-14 sm:pt-14">
            <span aria-hidden="true" className="bubble floaty top-16 right-[8%] hidden h-40 w-40 sm:block" />
            <span aria-hidden="true" className="bubble floaty top-40 right-[20%] hidden h-20 w-20 sm:block" style={{ animationDelay: "1.4s" }} />
            <span aria-hidden="true" className="bubble floaty top-24 left-[4%] hidden h-14 w-14 lg:block" style={{ animationDelay: "2.2s" }} />
            <p aria-hidden="true" className="absolute top-6 left-5 text-[11px] font-semibold tracking-[0.3em] text-white/60 uppercase sm:left-8">— Lighting</p>
            <p aria-hidden="true" className="absolute top-6 right-5 text-[11px] font-semibold tracking-[0.3em] text-white/60 uppercase sm:right-8">Compositing —</p>
            <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
            <p className="rise text-center text-sm font-medium text-accent">
              Lighting &amp; Compositing Artist · Growing into Houdini FX · Barcelona
            </p>
            <h1 className="rise rise-2 poster-type mt-2 text-center font-display text-[19vw] leading-[0.9] tracking-tight uppercase select-none sm:text-[10.5rem]">
              Alex<br />del Pino
            </h1>
            </div>
            <div
              ref={rowRef}
              onPointerDown={(e) => { drag.current = { x: e.clientX, left: rowRef.current?.scrollLeft ?? 0, moved: false }; }}
              onPointerMove={(e) => { if (!drag.current || !rowRef.current) return; const dx = e.clientX - drag.current.x; if (Math.abs(dx) > 6) drag.current.moved = true; rowRef.current.scrollLeft = drag.current.left - dx; }}
              onPointerUp={() => { window.setTimeout(() => { drag.current = null; }, 0); }}
              onClickCapture={(e) => { if (drag.current?.moved) { e.preventDefault(); e.stopPropagation(); } }}
              className="card-row relative z-10 -mt-[7vw] flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-5 pt-4 pb-6 sm:-mt-24 sm:gap-6 sm:px-[8vw]" aria-label="Projects">
              {projects.map((project, i) => (
                <a
                  key={project.id}
                  href={`#project-${project.id}`}
                  onClick={(e) => { e.preventDefault(); openProject(project.id); }}
                  className={`group relative w-44 shrink-0 snap-center cursor-pointer overflow-hidden rounded-[1.6rem] text-left shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] ring-1 ring-white/15 transition-transform duration-500 hover:-translate-y-2 sm:w-60 ${i % 3 === 1 ? "mt-10 sm:mt-16" : i % 3 === 2 ? "mt-4 sm:mt-8" : ""}`}
                >
                  <img src={project.image} alt={project.imageAlt} loading={i < 3 ? "eager" : "lazy"} decoding="async" className="aspect-[3/4.4] w-full object-cover transition-transform duration-700 group-hover:scale-105" style={{ objectPosition: project.imagePosition }} />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />
                  <span className="absolute top-3 left-3 rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">▶ {project.kind}</span>
                  <span className="absolute right-4 bottom-4 left-4">
                    <span className="block font-display text-lg tracking-wide text-white uppercase">{project.title}</span>
                    <span className="mt-0.5 block text-xs text-white/75">{project.role}</span>
                  </span>
                </a>
              ))}
            </div>
            <p className="relative text-center text-[11px] font-semibold tracking-[0.3em] text-white/50 uppercase">Drag · Swipe · Click a project</p>
            <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
            <p className="rise rise-3 mx-auto mt-8 max-w-2xl text-center text-lg leading-relaxed text-muted">
              I light and composite animated worlds — and I&apos;m growing into Houdini FX.
              Lighting is my proven centre: mood, atmosphere and final-image craft in Maya,
              Houdini/Solaris and Nuke, on a generalist 3D base. At La Salle I lead the
              lighting direction on the short film <em className="text-ink">Afloat</em>, and
              I&apos;m now looking for a <span className="text-ink">150-hour internship in
              Barcelona</span> to grow inside a production team.
            </p>
            <div className="rise rise-4 mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="/cv.pdf"
                download="Alex_del_Pino_CV.pdf"
                className="rounded-full bg-accent px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
              >
                Download CV
              </a>
              <a
                href="#work"
                className="rounded-full border border-line px-6 py-3 font-medium transition-colors hover:border-ink"
              >
                Explore the work
              </a>
              <a
                href={ARTSTATION}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-3 font-medium text-muted transition-colors hover:text-ink"
              >
                ArtStation ↗
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-3 font-medium text-muted transition-colors hover:text-ink"
              >
                LinkedIn ↗
              </a>
            </div>

            <div className="rise rise-4 mt-14">
              <ReelPlayer />
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-8 text-sm sm:grid-cols-4">
              <div>
                <dt className="text-muted">Currently</dt>
                <dd className="mt-1 font-medium">Lead Lighting, Afloat</dd>
              </div>
              <div>
                <dt className="text-muted">Looking for</dt>
                <dd className="mt-1 font-medium">150-hour internship</dd>
              </div>
              <div>
                <dt className="text-muted">Based in</dt>
                <dd className="mt-1 font-medium">Barcelona area</dd>
              </div>
              <div>
                <dt className="text-muted">First choice</dt>
                <dd className="mt-1 font-medium">Animation, then advertising</dd>
              </div>
            </dl>
            </div>
          </section>

        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <section id="work" className="scroll-mt-24 py-16 sm:py-24">
            <Reveal>
              <p className="text-sm font-semibold tracking-[0.25em] text-accent uppercase">Selected work</p>
              <h2 className="mt-3 font-display text-5xl tracking-wide uppercase sm:text-7xl">The projects</h2>
              <p className="mt-4 text-lg text-muted">Lighting, compositing and FX.</p>
            </Reveal>
            <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
              {projects.map((project, i) => (
                <Reveal key={project.id}>
                  <a href={`#project-${project.id}`}
                    onClick={(e) => { e.preventDefault(); openProject(project.id); }}
                    className="group block">
                    <span className="relative block overflow-hidden rounded-2xl ring-1 ring-line">
                      <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async"
                        style={{ objectPosition: project.imagePosition }}
                        className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="absolute right-4 bottom-4 left-4">
                        <span className="block font-display text-lg tracking-wide text-white uppercase sm:text-2xl">{project.title}</span>
                        <span className="mt-1 block text-xs text-white/80 sm:text-sm">{project.kind}</span>
                      </span>
                    </span>
                    <span className="mt-3 flex items-baseline justify-between gap-3 text-sm">
                      <span className="font-medium group-hover:text-accent">{project.role}</span>
                      <span className="shrink-0 text-muted">Open →</span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </section>

          <section id="about" className="scroll-mt-24 border-t border-line py-16 sm:py-24">
            <Reveal>
              <p className="text-sm font-semibold tracking-[0.25em] text-accent uppercase">About</p>
              <h2 className="mt-3 font-display text-5xl leading-[0.95] tracking-wide uppercase sm:text-7xl">
                Behind<br />the light
              </h2>
            </Reveal>

            <div className="mt-14 grid items-start gap-12 md:grid-cols-12">
              <Reveal className="md:col-span-5">
                <figure className="md:sticky md:top-28">
                  <div className="overflow-hidden rounded-2xl bg-[#1b1035] ring-1 ring-line">
                    <img src="/images/me.png" alt="Portrait of Alex del Pino Sempere" width={521} height={680} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover object-top" />
                  </div>
                  <figcaption className="mt-4 flex items-baseline justify-between gap-4">
                    <span className="font-display text-xl tracking-wide uppercase">Alex del Pino</span>
                    <span className="text-sm text-muted">Barcelona area</span>
                  </figcaption>
                  <dl className="mt-6 border-t border-line">
                    {facts.map(([k, v]) => (
                      <div key={k} className="grid gap-0.5 border-b border-line py-3.5">
                        <dt className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">{k}</dt>
                        <dd className="font-medium">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </figure>
              </Reveal>

              <div className="md:col-span-7">
                <Reveal>
                  <p className="text-2xl leading-snug text-ink sm:text-3xl">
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
                  <div className="mt-14 border-t border-line">
                    {[
                      ["01", "Light", "Mood, atmosphere and story, lit in Maya and Houdini/Solaris with Arnold, RenderMan and Karma."],
                      ["02", "Composite", "The final image in Nuke: integration, grain, glow and grade, matched to reference."],
                      ["03", "Grow into FX", "Simulations in Houdini, lit and composited by the same hand that made them."],
                    ].map(([n, t, d]) => (
                      <div key={n} className="grid gap-2 border-b border-line py-7 sm:grid-cols-[4rem_10rem_1fr] sm:gap-6">
                        <span className="font-display text-accent tabular-nums">{n}</span>
                        <h3 className="font-display text-2xl tracking-wide uppercase">{t}</h3>
                        <p className="leading-relaxed text-muted">{d}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>

                <Reveal>
                  <h3 className="mt-14 text-sm font-semibold tracking-[0.2em] text-muted uppercase">Tools</h3>
                  <dl className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                    {toolGroups.map(([k, v]) => (
                      <div key={k} className="border-t border-line pt-4">
                        <dt className="font-medium">{k}</dt>
                        <dd className="mt-1 text-muted">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-10 text-sm text-muted">Catalan and Spanish, native. English for technical communication in production.</p>
                </Reveal>
              </div>
            </div>
          </section>

          <section id="contact" className="scroll-mt-24 border-t border-line py-16 sm:py-24">
            <Reveal>
              <p className="text-sm font-semibold tracking-[0.25em] text-accent uppercase">Contact</p>
              <h2 className="mt-3 max-w-3xl font-display text-5xl leading-[0.95] tracking-wide uppercase sm:text-7xl">
                Let&apos;s make the next shot together.
              </h2>
              <p className="mt-5 max-w-xl text-lg text-muted">
                Available for a 150-hour internship in lighting &amp; compositing, in Barcelona.
              </p>
              <a href={`mailto:${EMAIL}`} className="mt-9 inline-block break-all text-2xl font-medium text-accent hover:underline sm:text-4xl">
                {EMAIL}
              </a>
              <nav aria-label="Profiles and documents" className="mt-12 border-t border-line">
                {[
                  ["Download CV", "/cv.pdf", "PDF ↓"],
                  ["Watch the reel", REEL, "YouTube ↗"],
                  ["LinkedIn", LINKEDIN, "in/aldepix ↗"],
                  ["ArtStation", ARTSTATION, "aldepix ↗"],
                ].map(([label, href, hint]) => (
                  <a key={label} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : { download: "Alex_del_Pino_CV.pdf" })}
                    className="group flex items-center justify-between gap-6 border-b border-line py-5 transition-colors hover:text-accent">
                    <span className="font-display text-2xl tracking-wide uppercase sm:text-3xl">{label}</span>
                    <span className="shrink-0 text-sm text-muted group-hover:text-accent">{hint}</span>
                  </a>
                ))}
              </nav>
              <div className="card-row mt-10 flex snap-x gap-4 overflow-x-auto pb-4" aria-label="Project gallery">
                {projects.map((project) => (
                  <a key={project.id} href={`#project-${project.id}`} onClick={(e) => { e.preventDefault(); openProject(project.id); }} className="group w-40 shrink-0 snap-start sm:w-52">
                    <span className="block overflow-hidden rounded-xl ring-1 ring-line">
                      <img src={project.image} alt="" loading="lazy" decoding="async" style={{ objectPosition: project.imagePosition }}
                        className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </span>
                    <span className="mt-2 block truncate text-sm font-medium group-hover:text-accent">{project.title}</span>
                  </a>
                ))}
              </div>
            </Reveal>
          </section>
        </div>
      </main>
      )}

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-muted sm:px-8">
          <p>© 2026 Alex del Pino Sempere</p>
          <p>Lighting &amp; compositing · Barcelona</p>
          <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-ink">{EMAIL}</a>
        </div>
      </footer>
    </div>
  );
}
