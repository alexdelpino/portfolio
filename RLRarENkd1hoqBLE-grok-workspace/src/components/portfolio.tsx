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


function ProjectSpread({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;
  return (
    <article id={`project-${project.id}`} className="scroll-mt-28 border-t border-line py-14 first:border-t-0 sm:py-20">
      <Reveal>
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-sm font-semibold tracking-[0.25em] text-accent uppercase">
            {String(index + 1).padStart(2, "0")} — {project.kind}
          </p>
          <p className="shrink-0 text-sm text-muted">{project.year}</p>
        </div>
        <h3 className="mt-3 font-display text-4xl tracking-wide uppercase sm:text-6xl">{project.title}</h3>
      </Reveal>
      <div className={`mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-12`}>
        <Reveal className={flip ? "lg:col-span-7 lg:order-2" : "lg:col-span-7"}>
          <figure>
            <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async"
              style={{ objectPosition: project.imagePosition }}
              className="aspect-[16/10] w-full rounded-2xl object-cover ring-1 ring-line" />
            {project.note ? <figcaption className="mt-3 text-sm text-muted">{project.note}</figcaption> : null}
          </figure>
        </Reveal>
        <Reveal className={flip ? "lg:col-span-5 lg:order-1" : "lg:col-span-5"}>
          <div className="rounded-2xl bg-surface p-6 ring-1 ring-line sm:p-8">
          <p className="text-lg leading-relaxed text-ink">{project.blurb}</p>
          <dl className="mt-7 space-y-3 border-t border-line pt-5 text-sm">
            <div className="flex justify-between gap-6"><dt className="text-muted">Role</dt><dd className="text-right font-medium">{project.role}</dd></div>
            <div className="flex justify-between gap-6"><dt className="text-muted">Tools</dt><dd className="text-right font-medium">{project.tools.join(" · ")}</dd></div>
          </dl>
          <h4 className="mt-8 text-sm font-semibold tracking-[0.2em] text-muted uppercase">What I did</h4>
          <ul className="mt-4 space-y-3">
            {project.details.map((d, i) => (
              <li key={d} className="grid grid-cols-[2rem_1fr] gap-2 leading-relaxed text-muted">
                <span className="font-display text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <a href={project.artstationUrl} target="_blank" rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-white transition-opacity hover:opacity-90">
            View on ArtStation ↗
          </a>
          </div>
        </Reveal>
      </div>
    </article>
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

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (id.startsWith("project-")) {
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 80);
    }
  }, []);

  return (
    <div id="top" className="min-h-screen bg-bg text-ink">
      <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" className="font-display text-lg tracking-wide uppercase">Alex del Pino</a>
          <nav aria-label="Page" className="flex items-center gap-5 text-sm sm:gap-8">
            <a href="#work" className="text-muted transition-colors hover:text-ink">Work</a>
            <a href="#about" className="hidden text-muted transition-colors hover:text-ink sm:inline">About</a>
            <a href="#contact" className="text-muted transition-colors hover:text-ink">Contact</a>
            <a href="/cv.pdf" download="Alex_del_Pino_CV.pdf" className="rounded-full bg-ink px-4 py-2 font-medium text-bg transition-opacity hover:opacity-85">CV ↓</a>
          </nav>
        </div>
      </header>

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
              <p className="mt-4 max-w-xl text-lg text-muted">Six pieces, explained here — no clicking through pages. What each one is, and exactly what I did on it.</p>
              <nav aria-label="Project index" className="mt-8 flex flex-wrap gap-2">
                {projects.map((project, i) => (
                  <a key={project.id} href={`#project-${project.id}`} className="rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-ink">
                    {String(i + 1).padStart(2, "0")} {project.title}
                  </a>
                ))}
              </nav>
              <div className="card-row mt-10 flex snap-x gap-4 overflow-x-auto pb-4" aria-label="Project gallery">
                {projects.map((project) => (
                  <a key={project.id} href={`#project-${project.id}`} className="group w-40 shrink-0 snap-start sm:w-52">
                    <span className="block overflow-hidden rounded-xl ring-1 ring-line">
                      <img src={project.image} alt="" loading="lazy" decoding="async" style={{ objectPosition: project.imagePosition }}
                        className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </span>
                    <span className="mt-2 block truncate text-sm font-medium group-hover:text-accent">{project.title}</span>
                  </a>
                ))}
              </div>
            </Reveal>
            <div className="mt-6">
              {projects.map((project, i) => <ProjectSpread key={project.id} project={project} index={i} />)}
            </div>
          </section>

          <section id="about" className="scroll-mt-24 border-t border-line py-16 sm:py-24">
            <Reveal>
              <p className="text-sm font-semibold tracking-[0.25em] text-accent uppercase">About</p>
              <h2 className="mt-3 font-display text-5xl tracking-wide uppercase sm:text-7xl">Light first.</h2>
            </Reveal>
            <div className="mt-12 grid items-start gap-10 md:grid-cols-12">
              <Reveal className="md:col-span-4">
                <div className="overflow-hidden rounded-2xl bg-[#1b1035] ring-1 ring-line">
                  <img src="/images/me.png" alt="Portrait of Alex del Pino Sempere" width={521} height={680} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover object-top" />
                </div>
                <p className="mt-3 text-sm text-muted">Alex del Pino Sempere</p>
              </Reveal>
              <div className="md:col-span-8">
                <Reveal>
                  <p className="max-w-2xl text-xl leading-relaxed text-ink">
                    Lighting &amp; compositing artist with a generalist 3D base, growing into
                    Houdini FX. I lead the lighting on <em>Afloat</em> at La Salle, and I care
                    about one thing above all: the final frame, and how light tells the story.
                  </p>
                </Reveal>
                <Reveal>
                  <dl className="mt-10 border-t border-line">
                    {facts.map(([k, v]) => (
                      <div key={k} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                        <dt className="text-sm font-medium text-accent">{k}</dt>
                        <dd className="font-medium">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
                <Reveal>
                  <h3 className="mt-12 text-sm font-semibold tracking-[0.2em] text-muted uppercase">Tools</h3>
                  <dl className="mt-4 grid gap-x-10 gap-y-5 sm:grid-cols-2">
                    {toolGroups.map(([k, v]) => (
                      <div key={k} className="border-t border-line pt-4">
                        <dt className="font-medium">{k}</dt>
                        <dd className="mt-1 text-muted">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-8 text-sm text-muted">Catalan and Spanish, native. English for technical communication in production.</p>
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
                  <a key={project.id} href={`#project-${project.id}`} className="group w-40 shrink-0 snap-start sm:w-52">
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
