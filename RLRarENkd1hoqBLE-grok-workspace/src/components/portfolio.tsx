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
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#102a35]">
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
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f7f2e9] text-xl text-[#17313d] shadow-xl transition-transform duration-300 group-hover:scale-110">▶</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4 flex flex-wrap justify-between gap-2 text-sm text-[#c3d2d6]">
        <span>Lighting &amp; Compositing Reel</span>
        <a href={REEL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#f7f2e9] hover:underline">Open in YouTube ↗</a>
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
      <header className="sticky top-0 z-40 bg-[#f7f2e9]/88 border-b border-line/70 backdrop-blur-xl">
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
        {/* Hero: who, what, proof, next step — professional first. */}
        <section className="mx-auto w-full max-w-6xl px-6 sm:px-10 pt-14 pb-16 sm:pt-20 sm:pb-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="kicker">Lighting &amp; Compositing Artist · Barcelona</p>
              <h1 className="mt-5 text-6xl leading-[0.98] sm:text-7xl">Alex del Pino<span className="text-warm">.</span></h1>
              <p className="mt-6 font-display text-3xl leading-tight sm:text-4xl">I light and composite <span className="italic-accent">animated worlds</span>.</p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                I lead the lighting on <em className="text-ink">Afloat</em> at La Salle and I&apos;m growing into Houdini FX.
                Warm light, atmosphere and a final frame that feels right — now looking for a
                <strong className="text-ink"> 150-hour internship in Barcelona</strong>, animation first.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#reel" className="btn btn-primary px-7 py-3">Watch the reel</a>
                <a href="#work" className="btn px-7 py-3">Selected work</a>
                <a href="/cv.pdf" download="Alex_del_Pino_CV.pdf" className="btn px-7 py-3">Download CV</a>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-6" delay={120}>
              <figure className="relative">
                <img src="/images/aticInteriorLighting.png" alt="Atic Interior Lighting: attic lit by candles and purple television light"
                  width={1280} height={800} loading="eager" decoding="async"
                  className="aspect-[16/10] w-full rounded-2xl object-cover shadow-[0_24px_60px_rgba(23,49,61,0.18)]" />
                <figcaption className="absolute bottom-4 left-4 rounded-xl bg-[#17313d]/85 px-4 py-3 text-sm text-[#f7f2e9] backdrop-blur">
                  <span className="font-semibold">Atic Interior Lighting</span> · Maya · Arnold · Nuke
                </figcaption>
              </figure>
            </Reveal>
          </div>
          <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
            {[
              ["Lead Lighting", "Afloat · La Salle"],
              ["6 projects", "Shorts, teasers & studies"],
              ["Maya · Houdini · Nuke", "Arnold · RenderMan · Karma"],
              ["150h internship", "Barcelona · animation first"],
            ].map(([a,b]) => (
              <div key={a} className="bg-paper px-6 py-5">
                <dt className="font-display text-xl leading-tight">{a}</dt>
                <dd className="mt-1 text-sm text-muted">{b}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Selected work: images visible, role and year at a glance. */}
        <section id="work" className="scroll-mt-28 border-t border-line bg-paper/60">
          <div className="mx-auto w-full max-w-6xl px-6 sm:px-10 py-16 sm:py-24">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="kicker">Selected work</h2>
                  <p className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Six shots, <span className="italic-accent">lit with intent</span>.</p>
                </div>
                <a href={ARTSTATION} target="_blank" rel="noopener noreferrer" className="btn px-6 py-2.5 text-sm">ArtStation ↗</a>
              </div>
            </Reveal>
            <ul className="mt-12 grid gap-8 sm:grid-cols-2">
              {projects.map((project, i) => (
                <li key={project.id}>
                  <Reveal delay={(i % 2) * 90}>
                    <button type="button" onClick={() => openProject(project.id)}
                      className="group block w-full overflow-hidden rounded-2xl border border-line bg-paper text-left shadow-[0_10px_36px_rgba(23,49,61,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(23,49,61,0.14)]">
                      <span className="relative block overflow-hidden">
                        <img src={project.image} alt={project.imageAlt} width={1200} height={750}
                          loading={i < 2 ? "eager" : "lazy"} decoding="async"
                          style={{ objectPosition: project.imagePosition }}
                          className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" />
                        <span className="absolute top-4 left-4 rounded-full bg-[#17313d]/85 px-3 py-1 text-xs font-semibold tracking-wide text-[#f7f2e9]">{project.kind}</span>
                      </span>
                      <span className="block px-6 py-6">
                        <span className="flex items-baseline justify-between gap-4">
                          <span className="font-display text-3xl leading-tight group-hover:text-accent">{project.title}</span>
                          <span className="shrink-0 text-sm text-muted">{project.year.split("—")[0].trim()}</span>
                        </span>
                        <span className="mt-2 block text-sm font-semibold text-accent">{project.role}</span>
                        <span className="mt-3 block leading-relaxed text-muted">{project.blurb}</span>
                        <span className="mt-5 flex flex-wrap items-center gap-2">
                          {project.tools.map((t) => <span key={t} className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-muted">{t}</span>)}
                          <span className="ml-auto text-sm font-semibold text-ink">View project <span aria-hidden="true" className="text-warm">→</span></span>
                        </span>
                      </span>
                    </button>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Reel in a deep panel — cinema contrast, no beach theatre. */}
        <section id="reel" className="scroll-mt-28">
          <div className="mx-auto w-full max-w-6xl px-6 sm:px-10 py-16 sm:py-24">
            <div className="rounded-[2rem] bg-[#17313d] px-6 py-12 text-[#f7f2e9] sm:px-12 sm:py-16">
              <Reveal>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h2 className="kicker kicker-light">Reel</h2>
                    <p className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Light, in <span className="italic text-[#e8a37c]">motion</span>.</p>
                  </div>
                  <p className="max-w-sm text-[15px] leading-relaxed text-[#c3d2d6]">Lighting and compositing across interiors, characters and night scenes.</p>
                </div>
                <div className="mt-10"><ReelPlayer /></div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* About: human, with facts a recruiter can scan. */}
        <section id="about" className="scroll-mt-28 border-t border-line bg-paper/60">
          <div className="mx-auto w-full max-w-6xl px-6 sm:px-10 py-16 sm:py-24">
            <Reveal>
              <h2 className="kicker">About</h2>
              <div className="mt-10 grid gap-12 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <img src="/images/me.png" alt="Portrait of Alex del Pino Sempere" width={521} height={680}
                    loading="lazy" decoding="async" className="w-44 rounded-2xl object-cover object-top shadow-[0_16px_40px_rgba(23,49,61,0.14)] sm:w-52" />
                  <p className="mt-4 text-sm text-muted">Alex del Pino Sempere<br />@aldepix</p>
                </div>
                <div className="lg:col-span-9">
                  <p className="max-w-3xl text-2xl leading-relaxed">
                    Hi, I&apos;m Alex, a lighting &amp; compositing artist near Barcelona. I light animated
                    worlds and I&apos;m growing into Houdini FX — right now I lead the lighting on
                    <em> Afloat</em>, our final-degree short at La Salle. I care about how a shot
                    <em> feels</em>, and light is how I get there. Off the clock I&apos;m probably watching
                    films for the lighting as much as the story.
                  </p>
                  <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                    {[
                      ["Currently", "Lead Lighting Artist on Afloat (La Salle)"],
                      ["Looking for", "150-hour internship in Barcelona — animation, then advertising, then games"],
                      ["Focus", "Lighting, compositing, growing into Houdini FX"],
                      ["Based", "Near Barcelona · open to the right move for the right studio"],
                    ].map(([a,b]) => (
                      <div key={a} className="bg-paper px-6 py-5">
                        <dt className="kicker">{a}</dt>
                        <dd className="mt-2 leading-relaxed">{b}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-8 grid gap-6 sm:grid-cols-3">
                    {[["Lighting", "Maya · Houdini / Solaris · USD"], ["Render", "Arnold · RenderMan · Karma"], ["Composite & more", "Nuke · Blender · DaVinci Resolve"]].map(([a,b]) => (
                      <div key={a}>
                        <h3 className="text-sm font-semibold tracking-wide text-accent uppercase">{a}</h3>
                        <p className="mt-2 text-muted">{b}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Contact: one clear, strong ending. */}
        <section id="contact" className="scroll-mt-28">
          <div className="mx-auto w-full max-w-6xl px-6 sm:px-10 py-16 sm:py-24">
            <Reveal>
              <h2 className="kicker">Contact</h2>
              <p className="mt-6 max-w-3xl font-display text-5xl leading-tight sm:text-6xl">
                Let&apos;s make the <span className="italic-accent">next shot</span> together.
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                Internship, junior role or a conversation about light — my inbox is open.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href={`mailto:${EMAIL}`} className="btn btn-primary px-7 py-3">{EMAIL}</a>
                <a href="/cv.pdf" download="Alex_del_Pino_CV.pdf" className="btn px-7 py-3">Download CV</a>
                <a href={REEL} target="_blank" rel="noopener noreferrer" className="btn px-7 py-3">Reel ↗</a>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn px-7 py-3">LinkedIn ↗</a>
                <a href={ARTSTATION} target="_blank" rel="noopener noreferrer" className="btn px-7 py-3">ArtStation ↗</a>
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
