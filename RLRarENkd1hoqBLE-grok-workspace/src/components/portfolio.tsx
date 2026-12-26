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
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#0a3549]">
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
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f3ead9] text-xl text-[#0b445b] shadow-xl transition-transform duration-300 group-hover:scale-110">▶</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4 flex flex-wrap justify-between gap-2 text-sm text-[#c3d2d6]">
        <span>Lighting &amp; Compositing Reel</span>
        <a href={REEL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#f3ead9] hover:underline">Open in YouTube ↗</a>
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
      <p className="mt-8 flex flex-wrap gap-2">{project.tools.map((t) => <span key={t} className="chip chip-blue">{t}</span>)}</p>
      <a href={project.artstationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8 px-7 py-3">View on ArtStation ↗</a>
      <nav aria-label="More projects" className="hairline mt-20 flex flex-wrap items-center justify-between gap-3 pt-10">
        <button type="button" onClick={() => onOpen(prev.id)} className="btn px-6 py-3 text-sm">← {prev.title}</button>
        <button type="button" onClick={() => onOpen(next.id)} className="btn px-6 py-3 text-sm">{next.title} →</button>
      </nav>
    </main>
  );
}

const services = [
  ["☀", "Lighting", "Character and environment light with mood and story — colorscripts, master rigs and final look."],
  ["◐", "Compositing", "Nuke templates, atmosphere, grain and grade so every shot sits in the same world."],
  ["≋", "Houdini FX", "Growing into FX: water, ripple and simulation work in Houdini, Solaris and Karma."],
  ["⬡", "Generalist 3D", "Set dressing, surfacing support and scene assembly across Maya and Blender."],
];
const skills: [string, number][] = [
  ["Maya · Arnold", 9], ["Nuke", 8], ["Houdini / Solaris · Karma", 7],
  ["Blender · Cycles", 7], ["RenderMan", 6], ["Substance Painter", 5],
];
const timeline = [
  ["2025 — present", "Lead Lighting Artist · Afloat", "Final-degree short at La Salle. Colorscript, lighting direction and Solaris/USD pipeline. Premiere planned September 2027."],
  ["2023 — 2027", "Animation & VFX · La Salle URL", "Degree focused on lighting, compositing and Houdini FX."],
  ["2024 — 2025", "Shorts & teasers", "El Vals Nocturn, El Destí Final and Bip Bob Splash — lighting, environment and FX."],
];

export function Portfolio() {
  const [intro, setIntro] = useState(true);
  const [openId, setOpenId] = useState<string | null>(null);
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

      {/* Dark pill header, Rhea-style */}
      <header className="sticky top-3 z-40 px-3 sm:px-6">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 rounded-full bg-[#0b445b] px-5 py-3 text-[#f3ead9] shadow-[0_16px_40px_rgba(11,68,91,0.25)] sm:px-7">
          <a href="#top" onClick={() => setOpenId(null)} className="flex items-center gap-2 font-semibold">
            <Coral className="h-6 w-6 text-[#a9c6cf]" />
            <span className="hidden sm:inline">ALEX DEL PINO</span><span className="sm:hidden">ADP</span>
          </a>
          <nav aria-label="Page" className="flex items-center gap-5 text-sm font-semibold sm:gap-7">
            <a href="#work" onClick={() => setOpenId(null)} className="hover:text-[#a9c6cf]">Work</a>
            <a href="#about" onClick={() => setOpenId(null)} className="hidden hover:text-[#a9c6cf] sm:inline">About</a>
            <a href="#reel" onClick={() => setOpenId(null)} className="hidden hover:text-[#a9c6cf] md:inline">Reel</a>
            <a href="#contact" onClick={() => setOpenId(null)} className="rounded-full bg-[#1e6d8c] px-4 py-2 text-[#faf4e6] transition hover:bg-[#0b445b]">Let&apos;s talk →</a>
          </nav>
        </div>
      </header>

      {openIndex >= 0 ? (
        <ProjectDetail project={projects[openIndex]} index={openIndex} onClose={closeProject} onOpen={openProject} />
      ) : (
      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Poster discipline strip */}
        <div aria-hidden="true" className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y-2 border-ink/70 py-3 text-[11px] font-bold tracking-[.18em] uppercase sm:text-xs">
          {["Lighting","Compositing","Houdini FX","3D Generalist","Animation","VFX"].map((w) => (
            <span key={w} className="inline-flex items-center gap-6">{w}<span className="sparkle">✦</span></span>
          ))}
        </div>

        {/* Hero collage */}
        <section className="pt-12 pb-10 sm:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="font-display text-2xl font-semibold"><span className="sparkle">✦</span> Hello! I&apos;m Alex</p>
              <p className="mt-4 flex flex-wrap gap-2">
                <span className="chip chip-blue">Lighting</span>
                <span className="chip">Compositing</span>
                <span className="chip chip-blue">Houdini FX</span>
              </p>
              <h1 className="mt-6 text-[3.4rem] leading-[0.95] font-semibold uppercase sm:text-7xl">
                I light<br /><span className="text-warm">animated</span><br />worlds
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                I&apos;m Alex del Pino, lead lighting artist on <em className="text-ink">Afloat</em> at La Salle,
                growing into Houdini FX. Warm light, atmosphere and a final frame that feels right.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#work" className="btn btn-primary px-7 py-3">View my work →</a>
                <a href="#reel" className="btn px-7 py-3">▶ Watch reel</a>
              </div>
              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6 text-center sm:text-left">
                {[["6", "projects"], ["150h", "internship sought"], ["2027", "Afloat premiere"]].map(([a,b]) => (
                  <div key={b}><dt className="font-display text-3xl">{a}</dt><dd className="text-xs tracking-wide text-muted uppercase">{b}</dd></div>
                ))}
              </dl>
            </Reveal>
            <Reveal className="lg:col-span-6" delay={120}>
              <div className="relative">
                <div aria-hidden="true" className="absolute -top-6 right-6 h-56 w-56 rounded-full bg-[#a9c6cf]/80 sm:h-72 sm:w-72" />
                <img src="/images/me.png" alt="Portrait of Alex del Pino Sempere" width={521} height={680} loading="eager" decoding="async"
                  className="relative ml-auto aspect-[4/5] w-3/4 rounded-[2rem] object-cover object-top shadow-[0_24px_60px_rgba(11,68,91,0.22)]" />
                <img src="/images/aticInteriorLighting.png" alt="" width={640} height={400} loading="eager" decoding="async"
                  className="absolute -bottom-8 left-0 w-1/2 rounded-2xl border-4 border-[#f3ead9] object-cover shadow-xl" />
                <p className="absolute right-0 -bottom-8 max-w-[12rem] rounded-2xl bg-[#0b445b] px-4 py-3 text-sm text-[#f3ead9]">
                  Designing light that makes shots <em className="text-[#a9c6cf]">feel</em> right.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* About panel */}
        <section id="about" className="scroll-mt-28 pt-14">
          <Reveal>
            <div className="grid overflow-hidden rounded-[2rem] bg-[#1e6d8c] text-[#f3ead9] lg:grid-cols-12">
              <img src="/images/afloat.png" alt="Afloat colorscript" width={1000} height={700} loading="lazy" decoding="async"
                className="h-64 w-full object-cover object-[82%_50%] lg:col-span-4 lg:h-full" />
              <div className="px-7 py-10 sm:px-10 lg:col-span-5">
                <h2 className="text-3xl font-semibold uppercase sm:text-4xl">Hi, I&apos;m Alex del Pino</h2>
                <p className="mt-4 leading-relaxed text-[#d7e6ea]">
                  Lighting &amp; compositing artist near Barcelona. I care about how a shot feels,
                  and light is how I get there. Off the clock I&apos;m probably watching films
                  for the lighting as much as the story.
                </p>
                <a href="#contact" className="mt-6 inline-block rounded-full border border-[#f3ead9]/60 px-5 py-2 text-sm font-semibold hover:bg-[#f3ead9] hover:text-[#0b445b]">More about me →</a>
              </div>
              <ul className="space-y-4 px-7 py-10 text-[15px] font-medium sm:px-10 lg:col-span-3">
                <li>◎ Based near Barcelona</li>
                <li>◎ Looking for a 150h internship</li>
                <li>◎ Open to animation first</li>
                <li>◎ Growing into Houdini FX</li>
              </ul>
            </div>
          </Reveal>
        </section>

        {/* What I do */}
        <section className="pt-16">
          <Reveal><h2 className="kicker"><span className="sparkle">✦</span> What I do</h2></Reveal>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(([icon, title, text], i) => (
              <li key={title}><Reveal delay={i * 80}>
                <div className="h-full rounded-3xl border border-line bg-paper px-6 py-7 shadow-[0_10px_30px_rgba(11,68,91,0.06)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1e6d8c] text-xl text-[#faf4e6]">{icon}</span>
                  <h3 className="mt-5 text-xl font-semibold tracking-wide uppercase">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
                </div>
              </Reveal></li>
            ))}
          </ul>
        </section>

        {/* Skills + experience dark panel */}
        <section className="pt-16">
          <Reveal>
            <div className="grid gap-12 rounded-[2rem] bg-[#0b445b] px-7 py-12 text-[#f3ead9] sm:px-12 lg:grid-cols-3">
              <div>
                <h2 className="kicker kicker-light"><span aria-hidden="true">✦</span> Experience</h2>
                <ul className="mt-7 space-y-7">
                  {[timeline[0], timeline[2]].map(([when, title, text]) => (
                    <li key={title} className="border-l-2 border-[#729ba5]/60 pl-5">
                      <p className="text-xs font-semibold tracking-[.14em] text-[#a9c6cf] uppercase">{when}</p>
                      <h3 className="mt-1 text-xl">{title}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-[#c3d2d6]">{text}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="kicker kicker-light"><span aria-hidden="true">✦</span> Education</h2>
                <ul className="mt-7 space-y-7">
                  {[timeline[1]].map(([when, title, text]) => (
                    <li key={title} className="border-l-2 border-[#729ba5]/60 pl-5">
                      <p className="text-xs font-semibold tracking-[.14em] text-[#a9c6cf] uppercase">{when}</p>
                      <h3 className="mt-1 text-xl">{title}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-[#c3d2d6]">{text}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-8 flex flex-wrap gap-2">
                  {["Animation","Lighting","Compositing","FX"].map((w) => (
                    <span key={w} className="rounded-full border border-[#a9c6cf]/70 px-3 py-1 text-[11px] font-bold tracking-[.1em] uppercase">{w}</span>
                  ))}
                </p>
              </div>
              <div>
                <h2 className="kicker kicker-light"><span aria-hidden="true">✦</span> Skills</h2>
                <ul className="mt-7 space-y-4">
                  {skills.map(([name, level]) => (
                    <li key={name} className="flex items-center justify-between gap-4">
                      <span className="text-[15px] font-medium">{name}</span>
                      <span aria-label={`${level} out of 10`} className="flex gap-1.5">
                        {Array.from({ length: 10 }).map((_, i) => (
                          <span key={i} className={`h-2.5 w-2.5 rounded-full ${i < level ? "bg-[#8fc3d4]" : "bg-[#f3ead9]/20"}`} />
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-[#a9c6cf]">Honest levels — always learning the next one.</p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Featured work */}
        <section id="work" className="scroll-mt-28 pt-16">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="kicker"><span className="sparkle">✦</span> Featured work</h2>
                <p className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Six shots, <span className="italic-accent">lit with intent</span>.</p>
              </div>
              <a href={ARTSTATION} target="_blank" rel="noopener noreferrer" className="btn px-6 py-2.5 text-sm">View all on ArtStation ↗</a>
            </div>
          </Reveal>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <li key={project.id}><Reveal delay={(i % 3) * 80}>
                <button type="button" onClick={() => openProject(project.id)}
                  className="group block w-full overflow-hidden rounded-3xl border border-line bg-paper text-left shadow-[0_10px_36px_rgba(11,68,91,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(11,68,91,0.14)]">
                  <span className="relative block overflow-hidden">
                    <img src={project.image} alt={project.imageAlt} width={900} height={600} loading={i < 3 ? "eager" : "lazy"} decoding="async"
                      style={{ objectPosition: project.imagePosition }}
                      className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    <span className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#f3ead9]/92 text-[#0b445b] shadow">→</span>
                  </span>
                  <span className="block px-6 py-5">
                    <span className="font-display text-2xl leading-tight group-hover:text-accent">{project.title}</span>
                    <span className="mt-1 block text-sm text-muted">{project.kind} · {project.year.split("—")[0].trim()}</span>
                    <span className="mt-2 block text-sm font-semibold text-accent">{project.role}</span>
                  </span>
                </button>
              </Reveal></li>
            ))}
          </ul>
          {/* Placeholder slot for a future piece */}
          <div className="mt-6 rounded-3xl border-2 border-dashed border-line bg-paper/50 px-7 py-8 text-center">
            <p className="kicker">Placeholder</p>
            <p className="mt-2 text-muted">Next shot goes here — VFX piece in progress, January 2027.</p>
          </div>
        </section>

        {/* Reel */}
        <section id="reel" className="scroll-mt-28 pt-16">
          <div className="rounded-[2rem] bg-[#0a3549] px-6 py-12 text-[#f3ead9] sm:px-12">
            <Reveal>
              <h2 className="kicker kicker-light">Reel</h2>
              <p className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Light, in <span className="italic text-[#8fc3d4]">motion</span>.</p>
              <div className="mt-10"><ReelPlayer /></div>
            </Reveal>
          </div>
        </section>

        {/* Kind words placeholder */}
        <section className="pt-16">
          <Reveal>
            <h2 className="kicker"><span className="sparkle">✦</span> Kind words</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[1,2,3].map((n) => (
                <figure key={n} className="rounded-3xl border-2 border-dashed border-line bg-paper/60 px-6 py-7">
                  <p className="kicker">Placeholder</p>
                  <blockquote className="mt-3 leading-relaxed text-muted">“A short quote from a teacher or teammate will live here.”</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold">Name · Role</figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Closing panel */}
        <section id="contact" className="scroll-mt-28 py-16">
          <Reveal>
            <div className="grid gap-10 rounded-[2rem] bg-[#1e6d8c] px-7 py-12 text-[#faf4e6] sm:px-12 lg:grid-cols-2">
              <div>
                <p className="text-xs font-semibold tracking-[.18em] uppercase">Ready to light something amazing?</p>
                <h2 className="mt-4 text-5xl leading-[0.98] font-semibold uppercase sm:text-6xl">Let&apos;s work<br />together</h2>
              </div>
              <div className="self-center">
                <p className="text-lg leading-relaxed">Internship, junior role or a conversation about light — my inbox is open.</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={`mailto:${EMAIL}`} className="rounded-full bg-[#0b445b] px-6 py-3 font-semibold text-[#f3ead9] transition hover:-translate-y-0.5">{EMAIL}</a>
                  <a href="/cv.pdf" download="Alex_del_Pino_CV.pdf" className="rounded-full border border-[#faf4e6]/70 px-6 py-3 font-semibold transition hover:bg-[#faf4e6] hover:text-[#0b445b]">Download CV</a>
                  <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#faf4e6]/70 px-6 py-3 font-semibold transition hover:bg-[#faf4e6] hover:text-[#0b445b]">LinkedIn ↗</a>
                  <a href={ARTSTATION} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#faf4e6]/70 px-6 py-3 font-semibold transition hover:bg-[#faf4e6] hover:text-[#0b445b]">ArtStation ↗</a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      )}

      <footer className="px-3 pb-4 sm:px-6">
        <div className="mx-auto grid w-full max-w-6xl gap-8 rounded-[2rem] bg-[#0b445b] px-7 py-10 text-[#c3d2d6] sm:grid-cols-3 sm:px-12">
          <div>
            <p className="flex items-center gap-2 font-semibold text-[#f3ead9]"><Coral className="h-6 w-6 text-[#a9c6cf]" /> ALEX DEL PINO</p>
            <p className="mt-3 font-display italic">I light animated worlds<span className="text-[#a9c6cf]">.</span></p>
          </div>
          <nav aria-label="Footer" className="space-y-2 text-sm">
            <p className="kicker kicker-light">Navigation</p>
            <a href="#work" className="block hover:text-[#f3ead9]">Work</a>
            <a href="#about" className="block hover:text-[#f3ead9]">About</a>
            <a href="#reel" className="block hover:text-[#f3ead9]">Reel</a>
            <a href="#contact" className="block hover:text-[#f3ead9]">Contact</a>
          </nav>
          <div className="space-y-2 text-sm">
            <p className="kicker kicker-light">Info</p>
            <a href={`mailto:${EMAIL}`} className="block hover:text-[#f3ead9]">{EMAIL}</a>
            <a href="/cv.pdf" download="Alex_del_Pino_CV.pdf" className="block hover:text-[#f3ead9]">CV ↓</a>
            <p>© 2026 Alex del Pino Sempere · @aldepix</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
