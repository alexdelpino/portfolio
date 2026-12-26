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
    palette: ['#2a1a3e', '#7b3fa0', '#e8873a', '#f4c46a', '#1c1026'],
    tc: "00:00:04:12",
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
    palette: ['#0d1b2e', '#2456a6', '#7fb2e5', '#e8f0f8', '#101418'],
    tc: "00:00:11:03",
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
    palette: ['#0f2e2e', '#1f8a8a', '#e54b8a', '#f2d5e0', '#14101c'],
    tc: "00:00:18:20",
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
    palette: ['#3b2a5e', '#8a6fc9', '#e8a86a', '#f6e3c8', '#241a38'],
    tc: "00:00:26:08",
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
    palette: ['#173a2e', '#2e8a6a', '#e8e4da', '#c94f38', '#0f2019'],
    tc: "00:00:33:16",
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
    palette: ['#2e1f16', '#a65a2e', '#d64541', '#e8d5b0', '#181008'],
    tc: "00:00:41:02",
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
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${visible ? "reveal-in" : ""} ${className}`}>{children}</div>;
}

function ReelPlayer() {
  const [playing, setPlaying] = useState(false);
  return (
    <figure>
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#100e0c] shadow-[0_40px_80px_-32px_rgba(0,0,0,.8)]">
        {playing ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${REEL_ID}?autoplay=1&rel=0`}
            title="Alex del Pino — Lighting & Compositing Reel"
            allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen
            className="absolute inset-0 h-full w-full" />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label="Play the lighting and compositing reel"
            className="group absolute inset-0 h-full w-full cursor-pointer">
            <img src="/images/aticInteriorLighting.png" alt="" width={1920} height={810} fetchPriority="high"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#ede6d6] text-xl text-[#141210] shadow-xl transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">▶</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4 flex flex-wrap justify-between gap-2 text-sm text-[#a79e8d]">
        <span>Lighting &amp; Compositing Reel · selected work</span>
        <a href={REEL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#ede6d6] hover:underline">Open in YouTube ↗</a>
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
    <main className="mx-auto w-full max-w-7xl px-6 pt-16 pb-32 sm:px-10 sm:pt-24">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button type="button" onClick={onClose} className="btn px-5 py-2.5">← All my projects</button>
        <p className="kicker">{index + 1} / {projects.length}</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => onOpen(prev.id)} aria-label={`Previous project: ${prev.title}`} className="btn px-5 py-2.5 text-sm">← Prev</button>
          <button type="button" onClick={() => onOpen(next.id)} aria-label={`Next project: ${next.title}`} className="btn px-5 py-2.5 text-sm">Next →</button>
        </div>
      </div>
      <p className="kicker mt-16">{String(index + 1).padStart(2, "0")} · {project.kind}</p>
      <h1 className="mt-3 text-5xl leading-[1.02] sm:text-7xl">{project.title}</h1>
      <p className="mt-4 text-lg text-muted">{project.year} · <span className="font-semibold text-ink">{project.role}</span></p>
      <figure className="mt-12">
        <div className="frame">
          <img src={project.image} alt={project.imageAlt} decoding="async" style={{ objectPosition: project.imagePosition }}
            className="reveal-img-inner aspect-[16/10] w-full object-cover" />
        </div>
        {project.note ? <figcaption className="mt-4 text-sm text-muted">{project.note}</figcaption> : null}
      </figure>
      <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-2xl leading-relaxed">{project.blurb}</p>
          <h2 className="kicker mt-12">What I did on it</h2>
          <ul className="mt-4">
            {project.details.map((d, i) => (
              <li key={d} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-5 text-lg leading-relaxed text-muted">
                <span className="font-display text-2xl italic text-accent">{i + 1}.</span><span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
        <aside className="rounded-2xl border border-line bg-paper p-7 lg:col-span-5">
          <dl className="space-y-3 text-[15px]">
            <div className="flex justify-between gap-6"><dt className="text-muted">Role</dt><dd className="text-right font-semibold">{project.role}</dd></div>
            <div className="flex justify-between gap-6 border-t border-line pt-3"><dt className="text-muted">Kind</dt><dd className="text-right font-semibold">{project.kind}</dd></div>
            <div className="flex justify-between gap-6 border-t border-line pt-3"><dt className="text-muted">When</dt><dd className="text-right font-semibold">{project.year}</dd></div>
            <div className="flex justify-between gap-6 border-t border-line pt-3"><dt className="text-muted">Tools</dt><dd className="text-right font-semibold">{project.tools.join(" · ")}</dd></div>
          </dl>
          <a href={project.artstationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-7 flex w-full px-6 py-3">View on ArtStation ↗</a>
        </aside>
      </div>
      <nav aria-label="More projects" className="hairline mt-20 flex flex-wrap items-center justify-between gap-3 pt-10">
        <button type="button" onClick={() => onOpen(prev.id)} className="btn px-6 py-3">← {prev.title}</button>
        <button type="button" onClick={onClose} className="btn px-6 py-3">All my projects</button>
        <button type="button" onClick={() => onOpen(next.id)} className="btn px-6 py-3">{next.title} →</button>
      </nav>
    </main>
  );
}

const detailCrops = ["20% 80%", "80% 20%", "15% 15%", "30% 70%", "70% 30%", "85% 75%"];

export function Portfolio() {
  const rowRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const openIndex = projects.findIndex((p) => p.id === openId);
  const openProject = (id: string) => { setOpenId(id); window.history.replaceState(null, "", `#project-${id}`); window.scrollTo({ top: 0 }); };
  const closeProject = () => { setOpenId(null); window.history.replaceState(null, "", "#work"); window.setTimeout(() => document.getElementById("work")?.scrollIntoView(), 50); };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const name = document.querySelector<HTMLElement>(".hero-name");
        if (name && y < window.innerHeight) {
          name.style.transform = `translateY(${y * 0.22}px)`;
          name.style.opacity = String(Math.max(0.25, 1 - y / (window.innerHeight * 0.9)));
        }
        document.querySelectorAll<HTMLElement>(".project-card").forEach((card, i) => {
          if (y < window.innerHeight * 1.2) card.style.translate = `0 ${y * (0.04 + (i % 3) * 0.035)}px`;
        });
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    const fromHash = () => { const id = window.location.hash.replace("#project-", ""); if (projects.some((p) => p.id === id)) setOpenId(id); };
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
      <header className="sticky top-0 z-40 bg-[#141210]/80 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 sm:px-10">
          <a href="#top" onClick={() => setOpenId(null)} className="font-display text-xl">Alex del Pino<span className="text-accent">.</span> <span className="ml-1 align-middle text-[11px] font-sans font-bold tracking-[0.25em] text-muted uppercase">Lighting / Comp</span></a>
          <nav aria-label="Page" className="flex items-center gap-5 text-sm font-semibold sm:gap-8">
            <a href="#work" onClick={() => setOpenId(null)} className="hover:text-accent">Projects</a>
            <a href="#about" onClick={() => setOpenId(null)} className="hidden hover:text-accent sm:inline">About me</a>
            <a href="#contact" onClick={() => setOpenId(null)} className="hover:text-accent">Contact</a>
            <a href="/cv.pdf" download="Alex_del_Pino_CV.pdf" className="btn btn-primary min-h-11 px-5 py-2.5 text-sm">CV ↓</a>
          </nav>
        </div>
      </header>

      {openIndex >= 0 ? (
        <ProjectDetail project={projects[openIndex]} index={openIndex} onClose={closeProject} onOpen={openProject} />
      ) : (
      <main className="w-full">
        {/* MISE composition, original cream editorial tone */}
        <section className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-20">
          <span aria-hidden="true" className="bubble" style={{ width: 150, height: 150, right: "6%", top: 30 }} />
          <div className="relative mx-auto w-full max-w-7xl px-6 text-center sm:px-10">
            <p className="rise kicker">Lighting &amp; Compositing Artist · Growing into Houdini FX · Barcelona</p>
            <h1 className="rise rise-2 hero-name mt-2 text-[21vw] uppercase sm:text-[11rem]">Alex<br />del Pino</h1>
          </div>
          <div id="work" ref={rowRef}
            onPointerDown={(e) => { drag.current = { x: e.clientX, left: rowRef.current?.scrollLeft ?? 0, moved: false }; }}
            onPointerMove={(e) => { if (!drag.current || !rowRef.current) return; const dx = e.clientX - drag.current.x; if (Math.abs(dx) > 6) drag.current.moved = true; rowRef.current.scrollLeft = drag.current.left - dx; }}
            onPointerUp={() => { window.setTimeout(() => { drag.current = null; }, 0); }}
            onClickCapture={(e) => { if (drag.current?.moved) { e.preventDefault(); e.stopPropagation(); } }}
            className="card-row relative z-10 -mt-[3.5vw] flex snap-x snap-mandatory scroll-mt-24 items-start gap-6 overflow-x-auto px-6 pt-6 pb-10 sm:-mt-14 sm:gap-8 sm:px-[8vw]" aria-label="Projects">
            {projects.map((project, i) => (
              <button key={project.id} type="button" onClick={() => openProject(project.id)}
                className={`project-card w-52 shrink-0 snap-center cursor-pointer sm:w-72 ${i % 3 === 1 ? "mt-12 sm:mt-20" : i % 3 === 2 ? "mt-5 sm:mt-10" : ""}`}>
                <img src={project.image} alt={project.imageAlt} loading={i < 3 ? "eager" : "lazy"} decoding="async" draggable={false}
                  className="aspect-[3/4] w-full object-cover" style={{ objectPosition: project.imagePosition }} />
                <span className="card-label">
                  <span className="block font-display text-base leading-tight text-[#ede6d6]">{project.title}</span>
                  <span className="mt-0.5 block text-[11px] font-bold tracking-[0.18em] text-accent uppercase">{project.role}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="relative mx-auto w-full max-w-7xl px-6 sm:px-10">
            <p className="rise rise-3 mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-muted">
              I light and composite animated worlds — mood, atmosphere and the final frame.
              Lead Lighting on <em className="text-ink">Afloat</em> at La Salle, now looking for a
              <strong className="text-ink"> 150-hour internship in Barcelona</strong>.
            </p>
            <div className="rise rise-4 mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href="/cv.pdf" download="Alex_del_Pino_CV.pdf" className="btn btn-primary px-7 py-3">Download CV</a>
              <a href="#projects" className="btn px-7 py-3">See my projects</a>
              <a href={ARTSTATION} target="_blank" rel="noopener noreferrer" className="btn px-6 py-3">ArtStation ↗</a>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn px-6 py-3">LinkedIn ↗</a>
            </div>
            <dl className="mt-14 grid grid-cols-2 gap-8 border-t border-line pt-10 text-sm sm:grid-cols-4">
              <div><dt className="kicker">Currently</dt><dd className="mt-1.5 font-semibold">Lead Lighting, Afloat</dd></div>
              <div><dt className="kicker">Looking for</dt><dd className="mt-1.5 font-semibold">150-hour internship</dd></div>
              <div><dt className="kicker">Based in</dt><dd className="mt-1.5 font-semibold">Barcelona area</dd></div>
              <div><dt className="kicker">First choice</dt><dd className="mt-1.5 font-semibold">Animation, then advertising</dd></div>
            </dl>
          </div>
        </section>

        <section id="projects" className="mx-auto w-full max-w-7xl scroll-mt-24 px-6 py-16 sm:px-10 sm:py-24">
          <Reveal>
            <p className="kicker">01 · My projects</p>
            <h2 className="mt-3 text-5xl sm:text-7xl">The <span className="italic-accent">projects</span></h2>
          </Reveal>
          <div className="mt-16 space-y-20 sm:space-y-24">
            {projects.map((project, i) => (
              <Reveal key={project.id} delay={80}>
                <article className="grid items-center gap-10 md:grid-cols-12 md:gap-16">
                  <a href={`#project-${project.id}`} onClick={(e) => { e.preventDefault(); openProject(project.id); }}
                    className={`group block md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
                    <span className="frame reveal-img block">
                      <span className="block overflow-hidden">
                        <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async"
                          style={{ objectPosition: detailCrops[i], transform: "scale(1.65)" }}
                          className="reveal-img-inner aspect-[16/10] w-full object-cover" />
                      </span>
                    </span>
                  </a>
                  <div className={`md:col-span-5 ${i % 2 ? "md:order-1" : ""}`}>
                    <p className="kicker">{String(i + 1).padStart(2, "0")} · {project.kind} · {project.year}</p>
                    <h3 className="mt-2 text-4xl sm:text-5xl">{project.title}</h3>
                    <p className="mt-3 font-semibold text-accent">{project.role}</p>
                    <p className="mt-4 leading-relaxed text-muted">{project.blurb}</p>
                    <ul className="mt-5 space-y-2 text-[15px] text-muted">
                      {project.details.map((d) => (
                        <li key={d} className="flex gap-2.5"><span aria-hidden="true" className="text-accent">—</span><span>{d}</span></li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a href={`#project-${project.id}`} onClick={(e) => { e.preventDefault(); openProject(project.id); }} className="btn px-6 py-2.5 text-sm">See this project →</a>
                      <a href={project.artstationUrl} target="_blank" rel="noopener noreferrer" className="btn px-6 py-2.5 text-sm">ArtStation ↗</a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="cinema">
          <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-10 sm:py-24">
            <Reveal><div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-4xl sm:text-6xl">The <span className="italic text-[#c9a45c]">reel</span></h2>
              <p className="kicker !text-[#a79e8d]">50 seconds, sound on</p>
            </div></Reveal>
            <div className="mt-10"><ReelPlayer /></div>
          </div>
        </section>

        <section id="about" className="mx-auto w-full max-w-3xl scroll-mt-24 px-6 py-16 sm:px-10 sm:py-24">
          <Reveal>
            <p className="kicker">02 · About me</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">Hi, I&apos;m <span className="italic-accent">Alex</span></h2>
            <div className="mt-10 flex flex-col gap-8 sm:flex-row">
              <img src="/images/me.png" alt="Portrait of Alex del Pino Sempere" width={521} height={680} loading="lazy" decoding="async" className="w-32 shrink-0 self-start border border-line object-cover object-top sm:w-40" />
              <div>
                <p className="text-lg leading-relaxed">
                  I&apos;m a lighting &amp; compositing artist near Barcelona. I light animated worlds and
                  I&apos;m growing into Houdini FX — right now I lead the lighting on <em>Afloat</em>, our
                  final-degree short at La Salle. I care about how a shot <em>feels</em>, and light is how
                  I get there. Off the clock I&apos;m probably watching films for the lighting as much as
                  the story.
                </p>
                <p className="mt-5 leading-relaxed text-muted">
                  I&apos;m looking for a 150-hour internship in Barcelona — animation first, advertising
                  and games welcome too.
                </p>
                <p className="mt-6 text-sm text-muted">Maya · Houdini / Solaris · Nuke · Arnold · RenderMan · Karma · Blender</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 text-sm font-semibold">
                  <a href={`mailto:${EMAIL}`} className="text-accent underline decoration-1 underline-offset-4 hover:text-ink">{EMAIL}</a>
                  <a href="/cv.pdf" download="Alex_del_Pino_CV.pdf" className="hover:text-accent">CV ↓</a>
                  <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-accent">LinkedIn ↗</a>
                  <a href={ARTSTATION} target="_blank" rel="noopener noreferrer" className="hover:text-accent">ArtStation ↗</a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ending */}
        <section id="contact" className="scroll-mt-24 bg-[#1a1714]">
          <div className="mx-auto w-full max-w-7xl px-6 py-20 text-center sm:px-10 sm:py-28">
            <Reveal>
              <p className="kicker">03 · Contact me</p>
              <h2 className="mx-auto mt-4 max-w-3xl text-5xl leading-[1.02] sm:text-7xl">
                Let&apos;s make the <span className="italic-accent">next shot</span> together.
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
                Available for a 150-hour internship in lighting &amp; compositing, in Barcelona.
              </p>
              <a href={`mailto:${EMAIL}`} className="mt-9 inline-block break-all font-display text-2xl text-accent underline decoration-1 underline-offset-8 hover:text-ink sm:text-4xl">{EMAIL}</a>
              <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
                <a href="/cv.pdf" download="Alex_del_Pino_CV.pdf" className="btn btn-primary px-7 py-3">Download CV</a>
                <a href={REEL} target="_blank" rel="noopener noreferrer" className="btn px-7 py-3">Watch my reel ↗</a>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn px-6 py-3">LinkedIn ↗</a>
                <a href={ARTSTATION} target="_blank" rel="noopener noreferrer" className="btn px-6 py-3">ArtStation ↗</a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      )}

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-10 sm:px-10 text-sm text-muted sm:px-8">
          <p>© 2026 Alex del Pino Sempere · @aldepix</p>
          <p className="font-display italic">I light animated worlds<span className="text-accent">.</span></p>
          <a href={`mailto:${EMAIL}`} className="font-semibold hover:text-ink">{EMAIL}</a>
        </div>
      </footer>
    </div>
  );
}
