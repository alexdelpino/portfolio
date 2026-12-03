import {
  useState,
  useEffect,
  useRef,
  useCallback,
  type FormEvent,
  type ReactNode,
  type MouseEvent,
} from "react";

const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";

type Category = "Projects" | "Lighting & Compositing" | "Modeling" | "Texturing";
type Filter = "All" | Category;

type Project = {
  id: string;
  title: string;
  category: Category;
  year: string;
  client: string;
  role: string;
  blurb: string;
  image: string;
  accentColor: string;
  tools: string[];
  details: string[];
};

const projects: Project[] = [
  {
    id: "afloat",
    title: "Afloat",
    category: "Projects",
    year: "September 2025 - Present",
    client: "La Salle",
    role: "AFLOAT SHORTFILM FINAL DEGREE PROJECT",
    blurb:
      "3D animated shortfilm developed as the final degree project at La Salle. Leading the lighting direction and establishing the visual language through the colorscript, while overseeing environment and character lighting. Responsible for scene assembly, render setup and the final compositing workflow, working across Maya, Houdini/Solaris and Nuke.",
    image: "/images/afloat.png",
    accentColor: "#E4A3B8",
    tools: ["Maya", "Houdini / Solaris", "Nuke", "USD"],
    details: [
      "Led the overall lighting direction and visual tone of the shortfilm through initial colorscripts and look development.",
      "Managed scene assembly in Solaris/USD and established master lighting rigs for key sequences.",
      "Built the final Nuke compositing templates to unify atmosphere, depth, and color grading across shots.",
    ],
  },
  {
    id: "valsNocturn",
    title: "El Vals Nocturn",
    category: "Projects",
    year: "January 2025 - June 2025",
    client: "La Salle",
    role: "EL VALS NOCTURN SHORTFILM",
    blurb:
      "3D animation shortfilm project focused on environment building and cinematic lighting. Developed the lighting for environments and scenes, working on the visual composition and atmosphere of the final shots.",
    image: "/images/valsNocturn.png",
    accentColor: "#7FA6D6",
    tools: ["Maya", "Arnold", "Nuke"],
    details: [
      "Designed and lit interior and exterior nocturnal environments to support the emotional pacing of the narrative.",
      "Balanced moonlight key sources with warm practical accents to create depth and visual separation.",
      "Delivered final composited shots with subtle atmospheric haze and lens integration.",
    ],
  },
  {
    id: "destiFinal",
    title: "El Destí Final",
    category: "Projects",
    year: "September 2024 - January 2025",
    client: "La Salle",
    role: "EL DESTÍ FINAL TEASER",
    blurb:
      "3D/VFX project where I worked across scene assembly, lighting and compositing. Responsible for bringing the different elements together and developing the final painterly look of the scenes.",
    image: "/images/destiFinal.png",
    accentColor: "#E09F5A",
    tools: ["Maya", "Houdini", "Nuke"],
    details: [
      "Assembled multi-department assets into cohesive render layers ready for lighting and FX integration.",
      "Developed a stylized painterly shading and compositing treatment in Nuke.",
      "Integrated FX elements seamlessly into the final teaser shots.",
    ],
  },
  {
    id: "bipBob",
    title: "Bip Bob Splash",
    category: "Projects",
    year: "May 2024 - June 2024",
    client: "La Salle",
    role: "BIP BOB SPLASH TEASER",
    blurb:
      "VFX project focused on liquid simulations for a cocktail bar environment. Worked on blender fluid simulation and the integration of the simulated elements into the 3D scene and final shots.",
    image: "/images/bipBobSplash.png",
    accentColor: "#5CC6D0",
    tools: ["Blender", "Nuke"],
    details: [
      "Created high-resolution fluid simulations for cocktail splashes and glass interactions in Blender.",
      "Set up refractive glass and liquid shaders under studio bar lighting.",
      "Composited render passes to enhance specular highlights and motion clarity.",
    ],
  },
  {
    id: "atic",
    title: "Atic Interior Lighting",
    category: "Lighting & Compositing",
    year: "June 2025",
    client: "La Salle",
    role: "ATIC INTERIOR LIGHTING",
    blurb:
      "Interior lighting and compositing exercise transforming an attic into a Coco-inspired scene. Balanced purple TV light with warm candlelight, refining the color and atmosphere to match the film's mood.",
    image: "/images/aticInteriorLighting.png",
    accentColor: "#C58CE8",
    tools: ["Maya", "Arnold", "Nuke"],
    details: [
      "Transformed an existing attic environment through set dressing and mood-driven lighting inspired by Pixar's Coco.",
      "Contrasted cool purple screen bounce light against warm multi-candle illumination.",
      "Refined color balance, glow, and bloom in Nuke to match the cinematic reference.",
    ],
  },
  {
    id: "matchMovie",
    title: "Lighting Match Movie",
    category: "Lighting & Compositing",
    year: "January 2025",
    client: "La Salle",
    role: "LIGHTING MATCH MOVIE",
    blurb:
      "Character lighting, look development, and compositing study matching a live-action film frame.",
    image: "/images/lightingMatchMovie.png",
    accentColor: "#D9B27C",
    tools: ["Maya", "Arnold", "Nuke"],
    details: [
      "Matched character lighting, shadow softness, and color palette directly to a live-action film frame.",
      "Adjusted skin subsurface scattering and rim light ratios for accurate visual integration.",
      "Finalized grain, halation, and color grading in Nuke.",
    ],
  },
];

const filters: Filter[] = ["All", "Projects", "Lighting & Compositing", "Modeling", "Texturing"];

const nav = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const skillGroups: { title: string; items: { name: string; note: string }[] }[] = [
  {
    title: "Disciplines",
    items: [
      { name: "Lighting & LookDev", note: "Colorscripts, mood, key/fill ratios, shading" },
      { name: "Compositing", note: "Multi-pass integration, AOVs, color & atmosphere" },
      { name: "VFX & Fluid Simulation", note: "Liquid FX, procedural effects, shot integration" },
      { name: "Scene Assembly & Environment", note: "Layout, USD pipelines, render optimization" },
    ],
  },
  {
    title: "3D & Pipeline Software",
    items: [
      { name: "Maya & Blender", note: "Scene building, lighting rigs, fluid sims" },
      { name: "Houdini & Solaris / USD", note: "Procedural FX, lookdev, USD stage assembly" },
      { name: "Nuke", note: "Node-based compositing, relighting, grain & lens FX" },
      { name: "Substance 3D Painter", note: "PBR texturing, surface detail, weathering" },
    ],
  },
  {
    title: "Finishing & Languages",
    items: [
      { name: "DaVinci Resolve", note: "Color grading, editorial assembly, finishing" },
      { name: "Adobe Creative Suite", note: "Colorscripts, concept paintovers, graphics" },
      { name: "Catalan & Spanish", note: "Native proficiency" },
      { name: "English", note: "Intermediate — technical & production workflow" },
    ],
  },
];

const milestones = [
  {
    year: "2020–22",
    label: "Technological Bachelor",
    place: "Gresol International American School",
    summary:
      "Built a strong technical and visual foundation in mathematics, physics, and digital design prior to specializing in 3D production.",
  },
  {
    year: "2023",
    label: "Animation & VFX Degree",
    place: "La Salle Ramon Llull University",
    summary:
      "Started formal training in 3D pipelines, modeling, look development, and cinematography in Barcelona.",
  },
  {
    year: "2024–25",
    label: "FX, Lighting & Comp",
    place: "Shortfilms & Teasers",
    summary:
      "Worked across fluid simulations, scene assembly, environment lighting, and multi-pass Nuke compositing on El Destí Final and El Vals Nocturn.",
  },
  {
    year: "2025–26",
    label: "Lead Lighting & Coordinator",
    place: "Afloat Final Degree Shortfilm",
    summary:
      "Leading the visual direction through colorscripts, Solaris/USD stage assembly, master lighting rigs, and final compositing templates.",
  },
];

const intents = ["Lighting / Comp", "3D Generalist", "VFX / FX", "Collaboration"] as const;
type Intent = (typeof intents)[number];

function RevealOnScroll({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function MinimalPlaceholder({
  title = "Nothing rendered here yet.",
  label = "Missing Render / Frame",
}: {
  title?: string;
  label?: string;
}) {
  return (
    <div className="flex h-full min-h-64 w-full flex-col items-center justify-center border border-line bg-bg-deep p-8 text-center">
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-muted"
        aria-hidden="true"
      >
        <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="12.5" cy="14.5" r="1.25" fill="currentColor" />
        <circle cx="23.5" cy="14.5" r="1.25" fill="currentColor" />
        <path
          d="M12.5 23.5C14 21.5 16 20.75 18 20.75C20 20.75 22 21.5 23.5 23.5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
      <p className="mt-4 font-display text-lg font-medium text-ink">{title}</p>
      <p className="mt-1 text-xs tracking-widest text-muted uppercase">{label}</p>
    </div>
  );
}

function SiteTitle({
  lines,
  as,
  size = "section",
}: {
  lines: [string, string, string];
  as: "h1" | "h2";
  size?: "hero" | "section" | "footer";
}) {
  const Tag = as;
  const scale =
    size === "hero"
      ? "text-5xl sm:text-7xl lg:text-8xl"
      : size === "footer"
        ? "text-4xl sm:text-6xl"
        : "text-4xl sm:text-5xl";

  return (
    <Tag className={`${scale} font-medium leading-none text-ink`}>
      <span className="block">{lines[0]}</span>
      <span className="my-1 block sm:my-2">
        <span className="inline-block bg-pill px-2 py-1 text-pill-ink italic leading-none transition-transform duration-300 hover:-rotate-1 sm:px-3">
          {lines[1]}
        </span>
      </span>
      <span className="block">{lines[2]}</span>
    </Tag>
  );
}

function Header({ onNavigateHome }: { onNavigateHome?: () => void }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur-md">
      <div className={`${wrap} flex flex-col md:h-16 md:flex-row md:items-center md:justify-between`}>
        <div className="flex items-center justify-between py-3 md:py-0">
          <a
            href="#top"
            onClick={onNavigateHome}
            className="font-display text-xl font-medium tracking-tight transition-opacity duration-200 hover:opacity-75"
          >
            Alex del Pino Sempere
          </a>
          <span className="border border-line px-2 py-1 text-xs tracking-widest text-muted uppercase md:hidden">
            2026 / 2027
          </span>
        </div>
        <nav aria-label="Page" className="grid grid-cols-4 border-t border-line md:flex md:items-center md:gap-2 md:border-0">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={onNavigateHome}
              className="group relative min-h-11 py-3 text-center text-sm text-ink transition-colors duration-200 hover:text-accent md:px-3"
            >
              <span>{item.label}</span>
              <span className="absolute inset-x-3 bottom-2 hidden h-px origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100 md:block" />
            </a>
          ))}
        </nav>
        <p className="hidden text-xs tracking-widest text-muted uppercase md:block">2026 / 2027</p>
      </div>
      <div className="h-0.5 bg-pill" aria-hidden="true" />
    </header>
  );
}

function Hero() {
  return (
    <section className={`${wrap} pt-12 pb-16 sm:pt-16 sm:pb-24`}>
      <div className="rise flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs tracking-widest text-muted uppercase">
          Portfolio — 3D Artist — 3D VFX, Lighting & Compositing
        </p>
        <span className="inline-flex items-center gap-2.5 border border-line bg-surface px-3.5 py-1.5 text-xs tracking-widest text-ink uppercase shadow-2xs">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pill opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-pill" />
          </span>
          Barcelona · Available for work
        </span>
      </div>

      <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
        <div className="rise rise-2 lg:col-span-7">
          <SiteTitle as="h1" size="hero" lines={["Alex", "del Pino", "Sempere."]} />
        </div>

        <div className="rise rise-3 lg:col-span-5">
          <a
            href="https://www.youtube.com/watch?v=El22b4yI3Ik"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block aspect-[16/10] overflow-hidden border border-line bg-ink shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            <img
              src="/images/afloat.png"
              alt="3D Lighting & Compositing Showreel Preview"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/10 transition-opacity duration-300 group-hover:opacity-95" />

            <div className="absolute top-4 right-4 left-4 flex items-center justify-between text-xs tracking-widest text-surface/90 uppercase">
              <span className="bg-ink/75 px-2.5 py-1 backdrop-blur-xs">Showreel 2026</span>
              <span className="inline-flex items-center gap-1.5 bg-pill px-3 py-1 font-medium text-pill-ink transition-transform duration-300 ease-out group-hover:scale-105">
                <span className="transition-transform duration-300 group-hover:translate-x-0.5">▶</span>
                Watch Reel
              </span>
            </div>

            <div className="absolute right-4 bottom-4 left-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
              <p className="font-display text-xl leading-tight text-surface">
                Lighting, LookDev & VFX Reel
              </p>
              <p className="mt-1 text-xs tracking-wider text-surface/75 uppercase">
                Maya · Houdini / Solaris · Nuke · Blender
              </p>
            </div>
          </a>
        </div>
      </div>

      <div className="rise rise-4 mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-12">
        <p className="max-w-xl text-lg leading-relaxed text-muted md:col-span-7">
          3D Animation & VFX Generalist specializing in VFX, Lighting and Compositing. Experienced 
          in building and lighting 3D scenes, creating FX simulations, and developing stylized looks 
          through compositing. Skilled in Maya, Blender, Houdini, Solaris/USD and Nuke, with a strong 
          focus on lighting, compositing and visual development.
        </p>

        <dl className="grid grid-cols-3 gap-4 md:col-span-5">
          <div>
            <dt className="text-xs tracking-widest text-muted uppercase">Showreel</dt>
            <dd className="mt-1 font-display text-lg tabular-nums">
              <a
                href="https://www.youtube.com/watch?v=El22b4yI3Ik"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-accent transition-colors duration-200 hover:text-ink"
              >
                <span className="border-b border-transparent transition-colors duration-200 group-hover:border-ink">
                  Watch
                </span>
                <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            </dd>
          </div>

          <div>
            <dt className="text-xs tracking-widest text-muted uppercase">Linkedin</dt>
            <dd className="mt-1 font-display text-lg tabular-nums">
              <a
                href="https://www.linkedin.com/in/aldepix/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-accent transition-colors duration-200 hover:text-ink"
              >
                <span className="border-b border-transparent transition-colors duration-200 group-hover:border-ink">
                  Connect
                </span>
                <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            </dd>
          </div>

          <div>
            <dt className="text-xs tracking-widest text-muted uppercase">Artstation</dt>
            <dd className="mt-1 font-display text-lg tabular-nums">
              <a
                href="https://aldepix.artstation.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-accent transition-colors duration-200 hover:text-ink"
              >
                <span className="border-b border-transparent transition-colors duration-200 group-hover:border-ink">
                  Gallery
                </span>
                <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="#work"
          className="group inline-flex min-h-11 items-center gap-2 bg-ink px-5 text-sm text-surface transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-pill hover:text-pill-ink hover:shadow-sm active:translate-y-0 active:scale-[0.97]"
        >
          <span>See my work</span>
          <span className="transition-transform duration-300 ease-out group-hover:translate-x-1">→</span>
        </a>
        <a
          href="#contact"
          className="inline-flex min-h-11 items-center border border-ink px-5 text-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-ink hover:text-surface hover:shadow-sm active:translate-y-0 active:scale-[0.97]"
        >
          Contact me
        </a>
      </div>
    </section>
  );
}

function Cover({ project, isActive }: { project: Project; isActive: boolean }) {
  const roleMap: Record<string, string> = {
    afloat: "Project Coordinator / Lead Lighting Artist",
    valsNocturn: "Lighting & Environment",
    destiFinal: "3D Generalist / VFX",
    bipBob: "VFX / FX",
    atic: "SET DRESSING / CHARACTER LIGHTING / LOOKDEV / COMPOSITING",
    matchMovie: "CHARACTER LIGHTING / LOOKDEV / COMPOSITING",
  };

  if (!project.image) return <MinimalPlaceholder label={project.title} />;

  return (
    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-ink p-5 sm:p-6">
      <img
        src={project.image}
        alt=""
        draggable={false}
        className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
          isActive
            ? "scale-105 blur-none opacity-100"
            : "scale-100 blur-[3px] opacity-65 group-hover:opacity-85"
        }`}
      />
      <div
        className={`absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
          isActive ? "bg-ink/25" : "bg-ink/55 group-hover:bg-ink/40"
        }`}
      />

      <div className="relative z-10 text-xs leading-snug tracking-widest text-surface/95 uppercase">
        <span>{roleMap[project.id] ?? project.role}</span>
      </div>

      <div
        className={`relative z-10 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
          isActive ? "-translate-y-32 sm:-translate-y-36" : "translate-y-0"
        }`}
      >
        <p className="font-display text-3xl leading-none text-surface sm:text-4xl">{project.title}</p>
        <div
          style={{ backgroundColor: project.accentColor }}
          className={`mt-3 h-1.5 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
            isActive ? "w-24 opacity-95" : "w-10 opacity-75"
          }`}
        />
      </div>
      <div />
    </div>
  );
}

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  if (total <= 1) return 0;
  let diff = (index - activeIndex) % total;
  if (diff < 0) diff += total;
  if (diff > Math.floor(total / 2)) {
    diff -= total;
  }
  return diff;
}

function Work({ onSelectProject }: { onSelectProject: (project: Project) => void }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCenterHovered, setIsCenterHovered] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);

  const dragStartX = useRef<number | null>(null);
  const didDrag = useRef(false);
  const pauseTimerRef = useRef<number | null>(null);

  const visible = projects.filter((project) => filter === "All" || project.category === filter);
  const total = visible.length;
  const safeActiveIndex = total > 0 ? activeIndex % total : 0;

  const isAutoPlaying = total > 1 && !isCenterHovered && !isUserPaused;

  const pauseTemporarily = useCallback(() => {
    setIsUserPaused(true);
    if (pauseTimerRef.current) {
      window.clearTimeout(pauseTimerRef.current);
    }
    pauseTimerRef.current = window.setTimeout(() => {
      setIsUserPaused(false);
    }, 3500);
  }, []);

  useEffect(() => {
    return () => {
      if (pauseTimerRef.current) window.clearTimeout(pauseTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, total]);

  function stepCarousel(direction: -1 | 1) {
    if (total === 0) return;
    pauseTemporarily();
    setActiveIndex((prev) => (prev + direction + total) % total);
  }

  function handleSelectIndex(index: number) {
    pauseTemporarily();
    setActiveIndex(index);
  }

  function handleFilterChange(item: Filter) {
    pauseTemporarily();
    setIsCenterHovered(false);
    setFilter(item);
    setActiveIndex(0);
  }

  function handlePointerDown(e: MouseEvent<HTMLDivElement>) {
    dragStartX.current = e.clientX;
    didDrag.current = false;
  }

  function handlePointerMove(e: MouseEvent<HTMLDivElement>) {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    if (Math.abs(delta) > 40) {
      didDrag.current = true;
      stepCarousel(delta < 0 ? 1 : -1);
      dragStartX.current = null;
    }
  }

  function handlePointerUp() {
    dragStartX.current = null;
  }

  return (
    <section
      id="work"
      onMouseLeave={() => {
        setIsCenterHovered(false);
        dragStartX.current = null;
      }}
      className="overflow-hidden border-t border-line py-12 sm:py-20"
    >
      <RevealOnScroll className={wrap}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div role="toolbar" aria-label="Filter projects by category" className="flex flex-wrap gap-2 overflow-x-auto pb-2 sm:pb-0">
            {filters.map((item) => {
              const count =
                item === "All" ? projects.length : projects.filter((project) => project.category === item).length;
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleFilterChange(item)}
                  className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 border px-3.5 text-sm transition-all duration-200 ease-out active:scale-[0.96] ${
                    active
                      ? "border-pill bg-pill text-pill-ink shadow-2xs"
                      : "border-line bg-transparent text-ink hover:-translate-y-0.5 hover:border-ink"
                  }`}
                >
                  {item}
                  <span className="tabular-nums opacity-70">{count}</span>
                </button>
              );
            })}
          </div>

          {total > 0 ? (
            <div className="hidden items-center justify-between gap-4 md:flex lg:justify-end">
              <p className="text-sm text-muted tabular-nums" aria-live="polite">
                {String(safeActiveIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepCarousel(-1)}
                  aria-label="Previous project"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-line bg-bg text-ink transition-all duration-200 hover:border-ink hover:bg-ink hover:text-surface active:scale-95"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => stepCarousel(1)}
                  aria-label="Next project"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-line bg-bg text-ink transition-all duration-200 hover:border-ink hover:bg-ink hover:text-surface active:scale-95"
                >
                  →
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </RevealOnScroll>

      {total === 0 ? (
        <div className={`${wrap} rise mt-10`}>
          <div className="flex min-h-[22rem] flex-col items-center justify-center border border-line bg-bg-deep/70 p-8 text-center sm:p-12">
            <span className="inline-block bg-pill px-2.5 py-1 text-xs font-medium tracking-widest text-pill-ink uppercase">
              {filter}
            </span>
            <h3 className="mt-5 font-display text-3xl font-medium text-ink sm:text-4xl">
              Still work in progress.
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              New {filter.toLowerCase()} pieces and breakdowns are currently in production and will be added to the archive soon.
            </p>
            <button
              type="button"
              onClick={() => handleFilterChange("All")}
              className="group mt-7 inline-flex min-h-11 cursor-pointer items-center gap-2 bg-ink px-5 text-sm text-surface transition-all duration-200 hover:-translate-y-0.5 hover:bg-pill hover:text-pill-ink active:translate-y-0 active:scale-[0.97]"
            >
              <span>View all pieces</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* MÒBIL: Llista vertical de projectes */}
          <div className={`${wrap} mt-8 flex flex-col gap-8 md:hidden`}>
            {visible.map((project, index) => (
              <article key={project.id} className="border border-line bg-surface p-4">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectProject(project)}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden border border-line bg-ink"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-ink/30" />
                  <div className="absolute top-3 left-3 text-[10px] tracking-widest text-surface uppercase">
                    {project.role}
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-medium text-accent">
                      {project.title}
                    </h3>
                    <span className="shrink-0 text-xs text-muted tabular-nums">{project.year}</span>
                  </div>
                  <p className="mt-1 text-xs tracking-wide text-muted">
                    {String(index + 1).padStart(2, "0")} — {project.category} — {project.client}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted line-clamp-3">
                    {project.blurb}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="mt-4 inline-flex min-h-10 cursor-pointer items-center gap-2 bg-ink px-4 text-xs font-medium text-surface uppercase tracking-wider transition-colors hover:bg-pill hover:text-pill-ink"
                  >
                    <span>View Project</span>
                    <span>→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* ORDINADOR: Carrusel horitzontal original exacte */}
          <div
            onMouseDown={handlePointerDown}
            onMouseMove={handlePointerMove}
            onMouseUp={handlePointerUp}
            className="relative mt-12 hidden h-[38rem] w-full cursor-grab select-none md:block active:cursor-grabbing"
          >
            {visible.map((project, index) => {
              const offset = getCircularOffset(index, safeActiveIndex, total);
              const isCenter = offset === 0;
              const isImmediateSide = Math.abs(offset) === 1;
              const isVisibleSlot = Math.abs(offset) <= 2;

              const translatePercent =
                offset === 0
                  ? 0
                  : offset > 0
                    ? offset === 1
                      ? 136
                      : 198
                    : offset === -1
                      ? -136
                      : -198;

              const scale = isCenter ? 1 : isImmediateSide ? 0.84 : 0.78;
              const opacity = isCenter ? 1 : isImmediateSide ? 0.85 : isVisibleSlot ? 0.45 : 0;
              const zIndex = isCenter ? 30 : isImmediateSide ? 20 : 10;

              return (
                <article
                  key={project.id}
                  aria-hidden={!isVisibleSlot}
                  onMouseEnter={() => {
                    if (isCenter) setIsCenterHovered(true);
                  }}
                  onMouseLeave={() => {
                    if (isCenter) setIsCenterHovered(false);
                  }}
                  style={{
                    transform: `translate3d(calc(-50% + ${translatePercent}%), -50%, 0) scale(${scale})`,
                    opacity,
                    zIndex,
                    pointerEvents: isVisibleSlot ? "auto" : "none",
                  }}
                  className={`group absolute top-1/2 left-1/2 origin-center transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                    isCenter
                      ? "w-[38rem]"
                      : "w-[20rem]"
                  }`}
                >
                  <div
                    role="button"
                    tabIndex={isVisibleSlot ? 0 : -1}
                    onClick={() => {
                      if (didDrag.current) return;
                      if (isCenter) {
                        onSelectProject(project);
                      } else {
                        handleSelectIndex(index);
                      }
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        if (isCenter) {
                          onSelectProject(project);
                        } else {
                          handleSelectIndex(index);
                        }
                      }
                    }}
                    className="relative w-full cursor-pointer text-left"
                  >
                    <div
                      className={`relative w-full overflow-hidden border bg-ink transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                        isCenter
                          ? "aspect-[4/3] border-ink shadow-2xl"
                          : "aspect-[3/4] border-line shadow-lg group-hover:border-ink"
                      }`}
                    >
                      <Cover project={project} isActive={isCenter} />

                      {!isCenter && isImmediateSide ? (
                        <span className="absolute top-4 right-4 z-25 bg-ink/80 px-2.5 py-1 text-[11px] tracking-widest text-surface uppercase opacity-0 backdrop-blur-xs transition-opacity duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:opacity-100">
                          {offset < 0 ? "← Focus" : "Focus →"}
                        </span>
                      ) : null}

                      {isCenter ? (
                        <div className="pointer-events-none absolute top-[48%] left-6 z-25 translate-y-2 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                          <span
                            style={{
                              backgroundColor: project.accentColor,
                              borderColor: project.accentColor,
                            }}
                            className="inline-flex items-center gap-2 border px-3.5 py-1.5 text-xs font-medium tracking-widest text-ink uppercase shadow-lg transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                          >
                            <span>View Project</span>
                            <span>→</span>
                          </span>
                        </div>
                      ) : null}

                      <div
                        className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-ink/95 p-5 text-xs leading-relaxed text-surface backdrop-blur-xs transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                          isCenter ? "translate-y-0" : "translate-y-full"
                        }`}
                      >
                        <span
                          style={{ color: project.accentColor }}
                          className="mb-1 block text-[11px] tracking-widest uppercase"
                        >
                          {project.role}
                        </span>
                        <p className="line-clamp-3">{project.blurb}</p>
                      </div>
                    </div>

                    <div
                      className={`absolute inset-x-0 top-full mt-4 transition-opacity duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                        isCenter ? "opacity-100" : "pointer-events-none opacity-0"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-2xl font-medium text-accent transition-colors duration-300">
                          {project.title}
                        </h3>
                        <span className="shrink-0 text-xs text-muted tabular-nums">{project.year}</span>
                      </div>
                      <p className="mt-1 text-xs tracking-wide text-muted">
                        {String(index + 1).padStart(2, "0")} — {project.category} — {project.client}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className={`${wrap} mt-12 hidden md:flex items-center justify-between`}>
            <div className="flex items-center gap-2" role="tablist" aria-label="Select project slide">
              {visible.map((project, index) => {
                const active = index === safeActiveIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Center ${project.title}`}
                    onClick={() => handleSelectIndex(index)}
                    className={`h-2 cursor-pointer transition-all duration-300 ${
                      active ? "w-10 bg-pill" : "w-2 bg-line hover:bg-muted"
                    }`}
                  />
                );
              })}
            </div>
            <div className="flex items-center gap-2 text-xs tracking-widest text-muted uppercase">
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                  isAutoPlaying ? "animate-pulse bg-pill" : "bg-muted/50"
                }`}
              />
              <span>{isAutoPlaying ? "Auto" : "Paused"}</span>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

function ProjectDetail({
  project,
  onBack,
  onSelectProject,
}: {
  project: Project;
  onBack: () => void;
  onSelectProject: (project: Project) => void;
}) {
  const currentIndex = projects.findIndex((item) => item.id === project.id);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <section className="rise py-12 sm:py-20">
      <div className={wrap}>
        <button
          type="button"
          onClick={onBack}
          className="group inline-flex min-h-11 cursor-pointer items-center gap-2 border border-ink px-4 text-sm transition-all duration-200 hover:bg-ink hover:text-surface active:scale-[0.97]"
        >
          <span className="transition-transform duration-200 group-hover:-translate-x-1">←</span>
          <span>Back to Work</span>
        </button>

        <div className="mt-8 border-b border-line pb-8">
          <p className="text-xs tracking-widest text-muted uppercase">
            {project.category} — {project.client} — {project.year}
          </p>
          <h1 className="mt-4 font-display text-5xl leading-none font-medium sm:text-7xl">
            {project.title}
          </h1>
          <p className="mt-4 inline-block bg-pill px-2.5 py-1 text-xs font-medium tracking-widest text-pill-ink uppercase">
            {project.role}
          </p>
        </div>

        <div className="mt-10 overflow-hidden border border-line bg-ink shadow-sm">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="max-h-[75vh] w-full object-cover"
            />
          ) : (
            <MinimalPlaceholder label={project.title} />
          )}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-xs tracking-widest text-muted uppercase">Overview & Software</h2>
            <dl className="mt-4 space-y-4 border-t border-line pt-4 text-sm">
              <div className="grid grid-cols-[6rem_1fr] gap-2">
                <dt className="text-muted">Timeline</dt>
                <dd>{project.year}</dd>
              </div>
              <div className="grid grid-cols-[6rem_1fr] gap-2">
                <dt className="text-muted">Context</dt>
                <dd>{project.client}</dd>
              </div>
              <div className="grid grid-cols-[6rem_1fr] gap-2">
                <dt className="text-muted">Discipline</dt>
                <dd>{project.category}</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="border border-line bg-surface px-3 py-1 text-xs tracking-wider text-ink uppercase transition-colors duration-200 hover:border-ink"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2 className="text-xs tracking-widest text-muted uppercase">Process & Breakdown</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink">{project.blurb}</p>
            <ul className="mt-8 space-y-4 border-t border-line pt-6">
              {project.details.map((detail, idx) => (
                <li key={idx} className="grid grid-cols-[2rem_1fr] gap-3 text-base leading-relaxed text-muted">
                  <span className="font-display text-sm tabular-nums text-ink">0{idx + 1}</span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs tracking-widest text-muted uppercase">Next Project</p>
            <p className="mt-1 font-display text-2xl font-medium">{nextProject.title}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              onSelectProject(nextProject);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group inline-flex min-h-11 cursor-pointer items-center gap-2 bg-ink px-5 text-sm text-surface transition-all duration-200 hover:-translate-y-0.5 hover:bg-pill hover:text-pill-ink active:translate-y-0 active:scale-[0.97]"
          >
            <span>View {nextProject.title}</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function About() {
  const [activeStep, setActiveStep] = useState(milestones.length - 1);
  const currentMilestone = milestones[activeStep];

  return (
    <section id="about" className="bg-bg-deep py-12 sm:py-20">
      <RevealOnScroll className={wrap}>
        <div className="grid items-end gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-xs tracking-widest text-muted uppercase">02 — About</p>
            <div className="mt-3">
              <SiteTitle as="h2" lines={["Shaping light,", "atmosphere", "& mood."]} />
            </div>
          </div>
          <blockquote className="border-l-2 border-pill pl-4 font-display text-xl leading-snug font-medium text-ink md:col-span-5 md:text-2xl">
            Light defines the story before a single word is spoken. Everything else is integration.
          </blockquote>
        </div>

        <div className="mt-10 border border-line bg-surface">
          <div className="grid lg:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-bg-deep sm:aspect-[16/9] lg:col-span-4 lg:aspect-auto lg:border-r lg:border-b-0">
              <img
                src="/images/me.png"
                alt="Alex del Pino Sempere"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8 lg:p-10">
              <div className="space-y-4 text-base leading-relaxed text-muted">
                <p>
                  I&apos;m <strong className="font-medium text-ink">Alex del Pino Sempere</strong>, a
                  3D Animation & VFX Generalist based in Barcelona, finishing my degree at La Salle
                  Ramon Llull University. My work focuses on cinematic lighting, compositing, and
                  look development—bridging technical scene assembly with visual storytelling.
                </p>
                <p>
                  From building colorscripts and leading lighting direction on shortfilms like{" "}
                  <em className="text-ink">Afloat</em> to crafting fluid FX simulations and final
                  Nuke composites, I enjoy taking raw 3D renders and shaping them into cohesive,
                  atmospheric frames across Maya, Houdini/Solaris, Blender, and Nuke.
                </p>
              </div>

              <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
                <div>
                  <dt className="text-[11px] tracking-widest text-muted uppercase">Focus</dt>
                  <dd className="mt-1 font-display text-lg font-medium text-ink sm:text-xl">
                    Lighting & Comp
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-widest text-muted uppercase">Base</dt>
                  <dd className="mt-1 font-display text-lg font-medium text-ink sm:text-xl">
                    Barcelona
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-widest text-muted uppercase">Education</dt>
                  <dd className="mt-1 font-display text-lg font-medium text-ink sm:text-xl">
                    La Salle
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="border-t border-line bg-bg/50 p-6 sm:p-8 lg:px-10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs tracking-widest text-muted uppercase">
                Interactive Timeline — Click any milestone
              </p>
              <span className="text-xs text-muted tabular-nums">
                0{activeStep + 1} / 0{milestones.length}
              </span>
            </div>

            <div className="relative mt-6">
              <div
                className="absolute top-3.5 right-6 left-6 hidden h-px bg-line sm:block"
                aria-hidden="true"
              />
              <div
                style={{
                  width: `${(activeStep / (milestones.length - 1)) * 100}%`,
                }}
                className="absolute top-3.5 left-6 hidden h-0.5 max-w-[calc(100%-3rem)] bg-pill transition-all duration-500 ease-out sm:block"
                aria-hidden="true"
              />

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {milestones.map((item, idx) => {
                  const isActive = idx === activeStep;
                  const isPassed = idx <= activeStep;
                  return (
                    <button
                      key={item.year}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      onMouseEnter={() => setActiveStep(idx)}
                      className="group relative z-10 flex cursor-pointer flex-col items-start text-left focus:outline-none"
                    >
                      <span
                        className={`inline-flex items-center gap-2 border px-2.5 py-1 text-xs font-medium tabular-nums transition-all duration-300 ${
                          isActive
                            ? "border-pill bg-pill text-pill-ink shadow-2xs"
                            : isPassed
                              ? "border-ink bg-surface text-ink"
                              : "border-line bg-bg text-muted group-hover:border-ink group-hover:text-ink"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            isActive ? "bg-pill-ink" : isPassed ? "bg-ink" : "bg-line"
                          }`}
                        />
                        {item.year}
                      </span>
                      <span
                        className={`mt-2.5 font-display text-base font-medium transition-colors duration-200 ${
                          isActive ? "text-ink" : "text-muted group-hover:text-ink"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="mt-0.5 text-xs text-muted">{item.place}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              key={currentMilestone.year}
              className="rise mt-6 flex flex-col justify-between gap-3 border-t border-line pt-5 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-xs tracking-widest text-accent uppercase">
                  {currentMilestone.year} · {currentMilestone.place}
                </p>
                <p className="mt-1 max-w-3xl text-sm leading-relaxed text-ink sm:text-base">
                  {currentMilestone.summary}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveStep((prev) => (prev - 1 + milestones.length) % milestones.length)
                  }
                  aria-label="Previous milestone"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-line bg-surface text-xs text-ink transition-colors hover:border-ink hover:bg-ink hover:text-surface"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => (prev + 1) % milestones.length)}
                  aria-label="Next milestone"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-line bg-surface text-xs text-ink transition-colors hover:border-ink hover:bg-ink hover:text-surface"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24">
      <RevealOnScroll className={wrap}>
        <p className="text-xs tracking-widest text-muted uppercase">03 — Skills</p>
        <div className="mt-4 grid items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <SiteTitle as="h2" lines={["Pipeline,", "software", "& craft."]} />
          </div>
          <p className="text-sm leading-relaxed text-muted md:col-span-5">
            Core disciplines, production software, and languages I work with across 3D animation, lighting, and VFX pipelines.
          </p>
        </div>
        <div className="mt-12 grid gap-12 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="border-b border-ink pb-3 font-display text-xl font-medium">{group.title}</h3>
              <ul>
                {group.items.map((item, index) => (
                  <li
                    key={item.name}
                    className="group border-b border-line py-3.5 transition-colors duration-200 hover:border-ink"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="w-6 shrink-0 text-xs text-muted tabular-nums transition-colors duration-200 group-hover:text-accent">
                        0{index + 1}
                      </span>
                      <span className="font-medium text-ink transition-transform duration-200 group-hover:translate-x-1">
                        {item.name}
                      </span>
                    </div>
                    <p className="mt-1 pl-9 text-xs leading-relaxed text-muted">{item.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [intent, setIntent] = useState<Intent>("Lighting / Comp");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<{ name: string; intent: Intent; gmailUrl: string } | null>(null);

  function buildGmailUrl(senderName: string, senderEmail: string, selectedIntent: Intent, bodyText: string) {
    const to = "aldepix.art@gmail.com";
    const subject = encodeURIComponent(`[Portfolio — ${selectedIntent}] Message from ${senderName}`);
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\nTopic: ${selectedIntent}\n\n${bodyText}`
    );
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "That email looks incomplete.";
    if (message.trim().length < 12) next.message = "A few more words — what do you need?";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const gmailUrl = buildGmailUrl(name.trim(), email.trim(), intent, message.trim());
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setSent({ name: name.trim(), intent, gmailUrl });
  }

  return (
    <section id="contact" className="bg-bg-deep py-16 sm:py-24">
      <RevealOnScroll className={wrap}>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-widest text-muted uppercase">04 — Contact</p>
            <div className="mt-4">
              <SiteTitle as="h2" lines={["Let's", "create", "together."]} />
            </div>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
              Available for lighting, compositing, and 3D/VFX generalist opportunities. Fill out the form to open a pre-addressed Gmail draft directly.
            </p>
            <dl className="mt-8 space-y-4 text-sm">
              <div className="grid grid-cols-[7rem_1fr] gap-3 border-t border-line pt-4">
                <dt className="text-muted">Location</dt>
                <dd>Barcelona, Spain (Remote / On-site)</dd>
              </div>
              <div className="grid grid-cols-[7rem_1fr] gap-3 border-t border-line pt-4">
                <dt className="text-muted">Email</dt>
                <dd>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=aldepix.art@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent transition-colors duration-200 hover:text-ink hover:underline"
                  >
                    aldepix.art@gmail.com ↗
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[7rem_1fr] gap-3 border-t border-line pt-4">
                <dt className="text-muted">Profiles</dt>
                <dd className="flex gap-4">
                  <a
                    href="https://www.linkedin.com/in/aldepix/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent transition-colors duration-200 hover:text-ink hover:underline"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href="https://aldepix.artstation.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent transition-colors duration-200 hover:text-ink hover:underline"
                  >
                    ArtStation ↗
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="border border-line bg-surface p-5 shadow-2xs sm:p-8 lg:col-span-7">
            {sent ? (
              <div role="status" className="rise flex min-h-80 flex-col justify-between">
                <div>
                  <p className="text-xs tracking-widest text-muted uppercase">Gmail Compose Opened</p>
                  <h3 className="mt-4 font-display text-4xl leading-none font-medium">Ready to send, {sent.name}.</h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                    A new Gmail tab has been opened with your {sent.intent.toLowerCase()} message pre-filled for{" "}
                    <span className="font-medium text-ink">aldepix.art@gmail.com</span>. If your browser blocked the pop-up, you can open it below.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={sent.gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 bg-ink px-5 text-sm text-surface transition-all duration-200 hover:-translate-y-0.5 hover:bg-pill hover:text-pill-ink"
                  >
                    <span>Open Gmail again</span>
                    <span>↗</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(null);
                      setMessage("");
                    }}
                    className="inline-flex min-h-11 cursor-pointer items-center border border-ink px-5 text-sm text-ink transition-all duration-200 hover:bg-ink hover:text-surface active:scale-[0.97]"
                  >
                    Write another
                  </button>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-sm">
                    <span>Name</span>
                    <input
                      name="name"
                      autoComplete="name"
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value);
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={errors.name ? true : undefined}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className="mt-2 min-h-11 w-full border border-line bg-bg px-3 text-ink transition-colors duration-200 focus:border-ink focus:outline-none"
                    />
                    {errors.name ? (
                      <span id="name-error" role="alert" className="mt-2 block text-sm text-accent">
                        {errors.name}
                      </span>
                    ) : null}
                  </label>
                  <label className="block text-sm">
                    <span>Your Email</span>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={errors.email ? true : undefined}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className="mt-2 min-h-11 w-full border border-line bg-bg px-3 text-ink transition-colors duration-200 focus:border-ink focus:outline-none"
                    />
                    {errors.email ? (
                      <span id="email-error" role="alert" className="mt-2 block text-sm text-accent">
                        {errors.email}
                      </span>
                    ) : null}
                  </label>
                </div>

                <fieldset>
                  <legend className="text-sm">Inquiry type</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {intents.map((item) => {
                      const active = intent === item;
                      return (
                        <label
                          key={item}
                          className={`inline-flex min-h-11 cursor-pointer items-center border px-3.5 text-sm transition-all duration-200 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent active:scale-[0.97] ${
                            active
                              ? "border-pill bg-pill text-pill-ink shadow-2xs"
                              : "border-line hover:-translate-y-0.5 hover:border-ink"
                          }`}
                        >
                          <input
                            type="radio"
                            name="intent"
                            value={item}
                            checked={active}
                            onChange={() => setIntent(item)}
                            className="sr-only"
                          />
                          {item}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <label className="block text-sm">
                  <span>Message</span>
                  <textarea
                    name="message"
                    rows={6}
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value);
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className="mt-2 w-full resize-y border border-line bg-bg px-3 py-3 text-ink transition-colors duration-200 focus:border-ink focus:outline-none"
                  />
                  {errors.message ? (
                    <span id="message-error" role="alert" className="mt-2 block text-sm text-accent">
                      {errors.message}
                    </span>
                  ) : null}
                </label>

                <button
                  type="submit"
                  className="group inline-flex min-h-11 cursor-pointer items-center gap-2 bg-ink px-5 text-sm text-surface transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-pill hover:text-pill-ink hover:shadow-sm active:translate-y-0 active:scale-[0.97]"
                >
                  <span>Compose in Gmail</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

function Footer({ onNavigateHome }: { onNavigateHome?: () => void }) {
  return (
    <footer className="border-t border-line">
      <RevealOnScroll className={`${wrap} py-16 sm:py-20`}>
        <SiteTitle as="h2" size="footer" lines={["Open for", "new", "projects."]} />
        <div className="mt-12 grid gap-10 sm:grid-cols-3">
          <div>
            <h3 className="text-xs tracking-widest text-muted uppercase">Index</h3>
            <ul className="mt-4 space-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={onNavigateHome}
                    className="text-sm transition-colors duration-200 hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs tracking-widest text-muted uppercase">Contact & Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>Alex del Pino Sempere</li>
              <li>Barcelona, Spain</li>
              <li>
                <a
                  href="https://www.linkedin.com/in/aldepix/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 hover:text-accent"
                >
                  LinkedIn — /in/aldepix ↗
                </a>
              </li>
              <li>
                <a
                  href="https://aldepix.artstation.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 hover:text-accent"
                >
                  ArtStation — alexdelpino ↗
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs tracking-widest text-muted uppercase">Specialization</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>3D VFX Generalist</li>
              <li>Lighting & Look Development</li>
              <li>Compositing & Scene Assembly</li>
              <li>Maya · Houdini · Solaris · Nuke</li>
            </ul>
          </div>
        </div>
      </RevealOnScroll>
      <div className="bg-ink text-surface">
        <div className={`${wrap} flex flex-col gap-3 py-4 text-sm sm:flex-row sm:items-center sm:justify-between`}>
          <p>© 2026 Alex del Pino Sempere. All rights reserved.</p>
          <a
            href="#top"
            className="group inline-flex min-h-11 items-center gap-1.5 transition-colors duration-200 hover:text-pill sm:min-h-0"
          >
            <span>Back to top</span>
            <span className="transition-transform duration-200 group-hover:-translate-y-0.5">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  function handleSelectProject(project: Project) {
    setSelectedProject(project);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleBackToWork() {
    setSelectedProject(null);
    setTimeout(() => {
      document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  }

  return (
    <div id="top" className="min-h-screen bg-bg text-ink">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-pill focus:px-3 focus:py-2 focus:text-pill-ink"
      >
        Skip to content
      </a>
      <Header onNavigateHome={() => setSelectedProject(null)} />
      <main id="content">
        {selectedProject ? (
          <ProjectDetail
            project={selectedProject}
            onBack={handleBackToWork}
            onSelectProject={handleSelectProject}
          />
        ) : (
          <>
            <Hero />
            <Work onSelectProject={handleSelectProject} />
            <About />
            <Skills />
            <Contact />
          </>
        )}
      </main>
      <Footer onNavigateHome={() => setSelectedProject(null)} />
    </div>
  );
}
