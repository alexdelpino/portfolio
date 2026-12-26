import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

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
      "Transformed an existing attic environment through set dressing and mood-driven lighting inspired by Pixar's Coco.",
      "Contrasted cool purple screen bounce light against warm multi-candle illumination.",
      "Refined colour balance, glow and bloom in Nuke to match the cinematic reference.",
    ],
  },
  {
    id: "valsNocturn",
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
      "Designed and lit interior and exterior nocturnal environments to support the emotional pacing of the narrative.",
      "Balanced moonlight key sources with warm practical accents to create depth and visual separation.",
      "Delivered final composited shots with subtle atmospheric haze and lens integration.",
    ],
  },
  {
    id: "matchMovie",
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
      "Matched character lighting, shadow softness and colour palette directly to a live-action film frame.",
      "Adjusted skin subsurface scattering and rim light ratios for accurate visual integration.",
      "Finalised grain, halation and colour grading in Nuke.",
    ],
  },
  {
    id: "afloat",
    title: "Afloat",
    kind: "Short film · La Salle",
    year: "September 2025 — present",
    role: "Lead Lighting Artist",
    blurb:
      "I lead the lighting direction: colorscript, environment and character lighting, Solaris/USD scene assembly, render setup and the Nuke compositing workflow the team works from.",
    image: "/images/afloat.png",
    imageAlt: "Afloat colorscript: Mia sitting on her bed, warm light falling across a violet bedroom",
    imagePosition: "82% 50%",
    tools: ["Maya", "Houdini / Solaris", "USD", "Nuke"],
    details: [
      "Led the overall lighting direction and visual tone of the short film through initial colorscripts and look development.",
      "Managed scene assembly in Solaris/USD and established master lighting rigs for key sequences.",
      "Built the final Nuke compositing templates to unify atmosphere, depth and colour grading across shots.",
    ],
    note: "In production at La Salle. Premiere planned for September 2027 at Phenomena Experience. Still shown: colorscript, work in progress.",
  },
  {
    id: "bipBob",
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
      "Created fluid simulations for cocktail splashes and glass interactions in Blender.",
      "Set up refractive glass and liquid shaders under studio bar lighting.",
      "Composited render passes to enhance specular highlights and motion clarity.",
    ],
  },
  {
    id: "destiFinal",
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
      "Assembled multi-department assets into cohesive render layers ready for lighting and FX integration.",
      "Developed a stylised painterly shading and compositing treatment in Nuke.",
      "Integrated FX elements into the final teaser shots.",
    ],
  },
];

const experience = [
  {
    period: "2025 — present",
    title: "Lead Lighting Artist — Afloat",
    place: "La Salle, Barcelona",
    summary:
      "Lighting direction on a short film in production: colorscript, master rigs, Solaris/USD assembly and the team's Nuke templates.",
  },
  {
    period: "2024 — 2025",
    title: "Lighting, FX & compositing — short films and teasers",
    place: "La Salle, Barcelona",
    summary:
      "El Vals Nocturn, El Destí Final and Bip Bob Splash: environment lighting, liquid simulation, scene assembly and final composites, shot by shot with a team.",
  },
  {
    period: "2023 — present",
    title: "Animation & VFX — La Salle Ramon Llull University",
    place: "Barcelona",
    summary:
      "Production-based training in 3D pipelines, cinematography and look development, specialised in lighting and compositing.",
  },
  {
    period: "2027",
    title: "Next step: 150-hour internship",
    place: "Barcelona",
    summary:
      "Looking to join a production team — animation first, then advertising or games — and grow inside a real pipeline.",
  },
];

const skills: { title: string; items: string[] }[] = [
  {
    title: "Lighting & compositing",
    items: [
      "Colorscripts and lighting direction",
      "Environment and character lighting",
      "Multi-pass compositing, AOVs, grading",
      "Look development and shading",
    ],
  },
  {
    title: "Pipeline",
    items: [
      "Houdini / Solaris / USD scene assembly",
      "Maya and Blender scene building",
      "Render setup and optimisation",
      "FX in Houdini — the direction I am growing into",
    ],
  },
  {
    title: "Software",
    items: [
      "Maya · Arnold · RenderMan",
      "Houdini · Karma · Solaris / USD",
      "Nuke · Blender · Substance Painter",
      "DaVinci Resolve · After Effects",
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

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (project: Project) => void;
}) {
  return (
    <article>
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Open ${project.title} project page`}
        className="group block w-full cursor-pointer text-left"
      >
        <span className="block overflow-hidden rounded-2xl ring-1 ring-line">
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: project.imagePosition }}
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </span>
        <span className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <span className="font-display text-2xl font-medium tracking-tight text-ink transition-colors group-hover:text-accent">
            {project.title}
          </span>
          <span className="text-sm text-muted">{project.year}</span>
        </span>
        <span className="mt-1 block text-sm font-medium text-accent">
          {project.role}
          <span className="font-normal text-muted"> · {project.kind}</span>
        </span>
        <span className="mt-3 block max-w-xl leading-relaxed text-muted">{project.blurb}</span>
        <span className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm text-muted">{project.tools.join("  ·  ")}</span>
          <span className="text-sm font-medium text-accent transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
            View project →
          </span>
        </span>
      </button>
    </article>
  );
}

function ProjectDetail({
  project,
  onBack,
  onSelect,
}: {
  project: Project;
  onBack: () => void;
  onSelect: (project: Project) => void;
}) {
  const index = projects.findIndex((item) => item.id === project.id);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [project.id]);

  return (
    <main className="mx-auto w-full max-w-6xl px-5 sm:px-8">
      <section className="rise pt-8 pb-16 sm:pt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="group inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-5 text-sm font-medium transition-colors hover:border-ink"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-0.5">←</span>
            All work
          </button>
          <nav aria-label="Project" className="flex items-center gap-2 text-sm">
            <button
              type="button"
              onClick={() => onSelect(previous)}
              aria-label={`Previous project: ${previous.title}`}
              className="group inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-4 font-medium transition-colors hover:border-ink"
            >
              <span className="transition-transform duration-200 group-hover:-translate-x-0.5">←</span>
              <span className="hidden sm:inline">{previous.title}</span>
              <span className="sm:hidden">Previous</span>
            </button>
            <span className="px-1 text-muted tabular-nums">
              {index + 1} / {projects.length}
            </span>
            <button
              type="button"
              onClick={() => onSelect(next)}
              aria-label={`Next project: ${next.title}`}
              className="group inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-4 font-medium transition-colors hover:border-ink"
            >
              <span className="hidden sm:inline">{next.title}</span>
              <span className="sm:hidden">Next</span>
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
            </button>
          </nav>
        </div>

        <p className="mt-10 text-sm font-medium text-accent">
          {project.role} · {project.kind}
        </p>
        <h1 className="mt-3 font-display text-5xl tracking-wide uppercase sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{project.blurb}</p>

        <figure className="mt-10">
          <img
            src={project.image}
            alt={project.imageAlt}
            style={{ objectPosition: project.imagePosition }}
            className="aspect-[16/9] w-full rounded-2xl object-cover ring-1 ring-line"
          />
          {project.note ? (
            <figcaption className="mt-3 text-sm text-muted">{project.note}</figcaption>
          ) : null}
        </figure>

        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="text-sm font-medium text-muted">Overview</h2>
            <dl className="mt-4 space-y-4 border-t border-line pt-5 text-sm">
              <div>
                <dt className="text-muted">Role</dt>
                <dd className="mt-0.5 font-medium">{project.role}</dd>
              </div>
              <div>
                <dt className="text-muted">Context</dt>
                <dd className="mt-0.5 font-medium">{project.kind}</dd>
              </div>
              <div>
                <dt className="text-muted">Timeline</dt>
                <dd className="mt-0.5 font-medium">{project.year}</dd>
              </div>
              <div>
                <dt className="text-muted">Tools</dt>
                <dd className="mt-0.5 font-medium">{project.tools.join(" · ")}</dd>
              </div>
            </dl>
          </div>
          <div className="md:col-span-8">
            <h2 className="text-sm font-medium text-muted">What I did</h2>
            <ul className="mt-4 space-y-5 border-t border-line pt-5">
              {project.details.map((detail, i) => (
                <li key={detail} className="grid grid-cols-[2.5rem_1fr] gap-3 leading-relaxed">
                  <span className="font-display text-accent tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-muted">{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <nav aria-label="All projects" className="mt-16 border-t border-line pt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-3xl font-medium tracking-tight">Browse all projects</h2>
              <p className="mt-1 text-sm text-muted">Jump straight to any project, or step through them in order.</p>
            </div>
            <p className="text-sm text-muted tabular-nums">
              {index + 1} of {projects.length} · use ← → keys
            </p>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {projects.map((item) => {
              const isCurrent = item.id === project.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(item)}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`group block w-full cursor-pointer overflow-hidden rounded-xl text-left ring-1 transition ${
                      isCurrent ? "ring-2 ring-accent" : "ring-line hover:ring-ink"
                    }`}
                  >
                    <span className="relative block overflow-hidden">
                      <img
                        src={item.image}
                        alt=""
                        loading="lazy"
                        style={{ objectPosition: item.imagePosition }}
                        className={`aspect-[16/10] w-full object-cover transition duration-500 ${
                          isCurrent ? "" : "group-hover:scale-[1.03]"
                        }`}
                      />
                      {isCurrent ? (
                        <span className="absolute top-2 left-2 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-white">
                          Viewing
                        </span>
                      ) : null}
                    </span>
                    <span className="block px-3 py-2.5">
                      <span className={`block truncate text-sm font-medium ${isCurrent ? "text-accent" : ""}`}>
                        {item.title}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-muted">{item.role}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onSelect(previous)}
              className="group cursor-pointer rounded-xl border border-line px-5 py-4 text-left transition-colors hover:border-ink"
            >
              <span className="text-sm text-muted">← Previous project</span>
              <span className="mt-1 block font-display text-2xl font-medium tracking-tight">{previous.title}</span>
              <span className="mt-1 block text-sm text-muted">{previous.role} · {previous.year}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelect(next)}
              className="group cursor-pointer rounded-xl border border-line px-5 py-4 text-right transition-colors hover:border-ink"
            >
              <span className="text-sm text-muted">Next project →</span>
              <span className="mt-1 block font-display text-2xl font-medium tracking-tight">{next.title}</span>
              <span className="mt-1 block text-sm text-muted">{next.role} · {next.year}</span>
            </button>
          </div>
        </nav>
      </section>
    </main>
  );
}

export function Portfolio() {
  const [selected, setSelected] = useState<Project | null>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  useEffect(() => {
    const match = window.location.hash.match(/^#project-(.+)$/);
    if (match) {
      const project = projects.find((item) => item.id === match[1]);
      if (project) setSelected(project);
    }
  }, []);

  useEffect(() => {
    const hash = selected ? `#project-${selected.id}` : "#top";
    window.history.replaceState(null, "", hash);
  }, [selected]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      const index = projects.findIndex((item) => item.id === selected.id);
      if (event.key === "ArrowRight") setSelected(projects[(index + 1) % projects.length]);
      if (event.key === "ArrowLeft")
        setSelected(projects[(index - 1 + projects.length) % projects.length]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const goSection = (id: string) => (event: MouseEvent) => {
    event.preventDefault();
    setSelected(null);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <div id="top" className="min-h-screen bg-bg text-ink">
      <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="cursor-pointer font-display text-lg tracking-wide uppercase"
          >
            Alex del Pino
          </button>
          <nav aria-label="Page" className="flex items-center gap-5 text-sm sm:gap-8">
            <a href="#work" onClick={goSection("work")} className="text-muted transition-colors hover:text-ink">
              Work
            </a>
            <a href="#about" onClick={goSection("about")} className="hidden text-muted transition-colors hover:text-ink sm:inline">
              About
            </a>
            <a href="#contact" onClick={goSection("contact")} className="text-muted transition-colors hover:text-ink">
              Contact
            </a>
            <a
              href="/cv.pdf"
              download="Alex_del_Pino_CV.pdf"
              className="rounded-full bg-ink px-4 py-2 font-medium text-bg transition-opacity hover:opacity-85"
            >
              CV ↓
            </a>
          </nav>
        </div>
      </header>

      {selected ? (
        <ProjectDetail
          project={selected}
          onBack={() => setSelected(null)}
          onSelect={setSelected}
        />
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
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelected(project)}
                  className={`group relative w-44 shrink-0 snap-center cursor-pointer overflow-hidden rounded-[1.6rem] text-left shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] ring-1 ring-white/15 transition-transform duration-500 hover:-translate-y-2 sm:w-60 ${i % 3 === 1 ? "mt-10 sm:mt-16" : i % 3 === 2 ? "mt-4 sm:mt-8" : ""}`}
                >
                  <img src={project.image} alt={project.imageAlt} loading={i < 3 ? "eager" : "lazy"} decoding="async" className="aspect-[3/4.4] w-full object-cover transition-transform duration-700 group-hover:scale-105" style={{ objectPosition: project.imagePosition }} />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />
                  <span className="absolute top-3 left-3 rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">▶ {project.kind}</span>
                  <span className="absolute right-4 bottom-4 left-4">
                    <span className="block font-display text-lg tracking-wide text-white uppercase">{project.title}</span>
                    <span className="mt-0.5 block text-xs text-white/75">{project.role}</span>
                  </span>
                </button>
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
          <section id="work" className="scroll-mt-24 border-t border-line py-16 sm:py-20">
            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-display text-4xl tracking-wide uppercase">Selected work</h2>
                <p className="text-sm text-muted">Six projects · click any piece for the breakdown</p>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-x-10 gap-y-16 sm:grid-cols-2">
              {projects.map((project) => (
                <Reveal key={project.id}>
                  <ProjectCard project={project} onSelect={setSelected} />
                </Reveal>
              ))}
            </div>
          </section>

          <section id="about" className="scroll-mt-24 border-t border-line py-16 sm:py-20">
            <div className="grid items-start gap-10 md:grid-cols-12">
              <Reveal className="md:col-span-4">
                <div className="overflow-hidden rounded-2xl bg-[#1b1035] ring-1 ring-line">
                  <img
                    src="/images/me.png"
                    alt="Portrait of Alex del Pino Sempere"
                    width={521}
                    height={680}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
                <p className="mt-3 text-sm text-muted">Alex del Pino Sempere · Barcelona area</p>
              </Reveal>
              <div className="md:col-span-8">
                <Reveal>
                  <h2 className="font-display text-4xl tracking-wide uppercase">About</h2>
                  <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
                    <p>
                      I&apos;m a lighting and compositing artist with a generalist 3D base,
                      growing into FX in Houdini — the natural expansion of the same pipeline.
                      Modeling and set dressing support that work; the headline is the final
                      frame, and how light tells the story before anyone reads a line of
                      dialogue.
                    </p>
                    <p>
                      Over the last three years at La Salle I&apos;ve worked shot by shot on
                      short films and teasers with full teams — environment lighting, liquid FX,
                      scene assembly — and I now lead the lighting direction on{" "}
                      <em className="text-ink">Afloat</em>, from colorscript to the Nuke
                      templates the whole team composites from.
                    </p>
                    <p>
                      I&apos;m looking for a 150-hour internship in Barcelona, ideally in
                      animation, to bring that experience into a studio pipeline and keep
                      growing as an artist.
                    </p>
                  </div>
                </Reveal>

                <div className="mt-12 space-y-0 border-t border-line">
                  {experience.map((item) => (
                    <Reveal key={item.title}>
                      <div className="grid gap-2 border-b border-line py-6 sm:grid-cols-[10rem_1fr] sm:gap-6">
                        <p className="text-sm font-medium text-accent">{item.period}</p>
                        <div>
                          <h3 className="font-medium">
                            {item.title}
                            <span className="font-normal text-muted"> · {item.place}</span>
                          </h3>
                          <p className="mt-1.5 max-w-xl leading-relaxed text-muted">
                            {item.summary}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="border-t border-line py-16 sm:py-20">
            <Reveal>
              <h2 className="font-display text-4xl tracking-wide uppercase">Skills</h2>
            </Reveal>
            <div className="mt-10 grid gap-10 sm:grid-cols-3">
              {skills.map((group) => (
                <Reveal key={group.title}>
                  <div className="border-t-2 border-ink pt-5">
                    <h3 className="font-medium">{group.title}</h3>
                    <ul className="mt-4 space-y-2.5 leading-relaxed text-muted">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-10 text-muted">
              Catalan and Spanish, native. English for technical communication in production.
            </p>
          </section>

          <section id="contact" className="scroll-mt-24 border-t border-line py-16 sm:py-24">
            <Reveal>
              <p className="text-sm font-medium text-accent">Internship · Barcelona · 150 hours</p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
                Let&apos;s make the next shot together.
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
                I&apos;m available for a 150-hour internship in lighting &amp; compositing —
                animation first, also open to advertising and games. Everything a recruiter
                needs is one click away:
              </p>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-8 inline-block text-xl font-medium text-accent hover:underline sm:text-2xl"
              >
                {EMAIL}
              </a>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="/cv.pdf"
                  download="Alex_del_Pino_CV.pdf"
                  className="rounded-full bg-accent px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
                >
                  Download CV ↓
                </a>
                <a
                  href={REEL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-6 py-3 font-medium transition-colors hover:border-ink"
                >
                  Watch the reel ↗
                </a>
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-6 py-3 font-medium transition-colors hover:border-ink"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={ARTSTATION}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-6 py-3 font-medium transition-colors hover:border-ink"
                >
                  ArtStation ↗
                </a>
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
          <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-ink">
            {EMAIL}
          </a>
        </div>
      </footer>
    </div>
  );
}
