const REEL = "https://www.youtube.com/watch?v=El22b4yI3Ik";
const EMAIL = "aldepix.art@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/aldepix/";
const ARTSTATION = "https://aldepix.artstation.com/";

type Project = {
  title: string;
  kind: string;
  year: string;
  role: string;
  blurb: string;
  image: string;
  tools: string[];
};

const featured: Project = {
  title: "Afloat",
  kind: "Final degree short film · La Salle",
  year: "2025 — present",
  role: "Lead Lighting Artist",
  blurb:
    "I lead the lighting direction: colorscript, environment and character lighting, Solaris/USD scene assembly, render setup and the Nuke compositing workflow the team works from.",
  image: "/images/afloat.png",
  tools: ["Maya", "Houdini / Solaris", "USD", "Nuke"],
};

const projects: Project[] = [
  {
    title: "El Vals Nocturn",
    kind: "Short film · La Salle",
    year: "2025",
    role: "Lighting & Environment",
    blurb:
      "Environment and scene lighting for a nocturnal short film: moonlight keys against warm practicals, finished in Nuke.",
    image: "/images/valsNocturn.png",
    tools: ["Maya", "Arnold", "Nuke"],
  },
  {
    title: "Atic Interior Lighting",
    kind: "Lighting exercise · La Salle",
    year: "2025",
    role: "Set dressing, lighting, compositing",
    blurb:
      "An attic relit as a Coco-inspired interior: purple TV light against warm candlelight, matched to reference in Nuke.",
    image: "/images/aticInteriorLighting.png",
    tools: ["Maya", "Arnold", "Nuke"],
  },
  {
    title: "El Destí Final",
    kind: "Teaser · La Salle",
    year: "2024 — 2025",
    role: "3D Generalist / VFX",
    blurb:
      "Scene assembly, lighting and compositing across departments, developing the painterly final look of the teaser.",
    image: "/images/destiFinal.png",
    tools: ["Maya", "Houdini", "Nuke"],
  },
  {
    title: "Lighting Match Movie",
    kind: "Lighting exercise · La Salle",
    year: "2025",
    role: "Character lighting & compositing",
    blurb:
      "Character lighting and look development matched to a live-action film frame, finished with grain and halation in Nuke.",
    image: "/images/lightingMatchMovie.png",
    tools: ["Maya", "Arnold", "Nuke"],
  },
  {
    title: "Bip Bob Splash",
    kind: "Teaser · La Salle",
    year: "2024",
    role: "VFX / FX",
    blurb:
      "Liquid simulation for a cocktail bar teaser in Blender, integrated and composited into the final shots.",
    image: "/images/bipBobSplash.png",
    tools: ["Blender", "Nuke"],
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
      "FX in Houdini, growing specialism",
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

function ProjectMeta({ project }: { project: Project }) {
  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="font-display text-2xl font-medium tracking-tight text-ink">
          {project.title}
        </h3>
        <p className="text-sm text-muted">{project.year}</p>
      </div>
      <p className="mt-1 text-sm font-medium text-accent">
        {project.role}
        <span className="font-normal text-muted"> · {project.kind}</span>
      </p>
      <p className="mt-3 max-w-xl leading-relaxed text-muted">{project.blurb}</p>
      <p className="mt-3 text-sm text-muted">{project.tools.join("  ·  ")}</p>
    </div>
  );
}

export function Portfolio() {
  return (
    <div id="top" className="min-h-screen bg-bg text-ink">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
        <a href="#top" className="font-display text-lg font-medium tracking-tight">
          Alex del Pino
        </a>
        <nav aria-label="Page" className="flex items-center gap-5 text-sm sm:gap-8">
          <a href="#work" className="text-muted transition-colors hover:text-ink">
            Work
          </a>
          <a href="#about" className="text-muted transition-colors hover:text-ink">
            About
          </a>
          <a href="#contact" className="text-muted transition-colors hover:text-ink">
            Contact
          </a>
          <a
            href="/cv.pdf"
            download="Alex_del_Pino_CV.pdf"
            className="rounded-full bg-ink px-4 py-2 font-medium text-bg transition-opacity hover:opacity-85"
          >
            CV
          </a>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <section className="pt-10 pb-14 sm:pt-16">
          <p className="text-sm font-medium text-accent">
            Lighting &amp; compositing · Animation &amp; VFX
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] font-medium tracking-tight sm:text-7xl">
            Alex del Pino Sempere
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Final-year Animation &amp; VFX student at La Salle, leading lighting on the short
            film <em className="text-ink">Afloat</em>. I build and light scenes in Maya and
            Houdini/Solaris, and finish them in Nuke. Looking for a 150-hour curricular
            internship in lighting &amp; compositing.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={REEL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-accent px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
            >
              Watch the reel
            </a>
            <a
              href="#work"
              className="rounded-full border border-line px-6 py-3 font-medium transition-colors hover:border-ink"
            >
              Selected work
            </a>
          </div>

          <figure className="mt-14">
            <img
              src={featured.image}
              alt="Still from Afloat, final degree short film"
              className="aspect-[16/8] w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-sm text-muted">
              <span>
                <span className="font-medium text-ink">Afloat</span> — final degree short film,
                lighting direction
              </span>
              <span>2025 — present</span>
            </figcaption>
          </figure>
        </section>

        <section id="work" className="border-t border-line py-16 sm:py-20">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-4xl font-medium tracking-tight">Selected work</h2>
            <a
              href={REEL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-accent hover:underline"
            >
              Lighting &amp; compositing reel ↗
            </a>
          </div>

          <article className="mt-12">
            <img
              src={featured.image}
              alt="Afloat — environment lighting"
              className="aspect-[16/8] w-full rounded-2xl object-cover"
            />
            <ProjectMeta project={featured} />
          </article>

          <div className="mt-16 grid gap-x-10 gap-y-16 sm:grid-cols-2">
            {projects.map((project) => (
              <article key={project.title}>
                <img
                  src={project.image}
                  alt={`${project.title} — still`}
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
                <ProjectMeta project={project} />
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="border-t border-line py-16 sm:py-20">
          <div className="grid items-start gap-10 md:grid-cols-12">
            <img
              src="/images/me.png"
              alt="Alex del Pino Sempere"
              loading="lazy"
              className="aspect-square w-full rounded-2xl object-cover md:col-span-4"
            />
            <div className="md:col-span-8">
              <h2 className="font-display text-4xl font-medium tracking-tight">About</h2>
              <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
                <p>
                  I&apos;m a final-year Animation &amp; VFX student at La Salle Ramon Llull
                  University, based near Barcelona. I specialise in lighting and compositing,
                  with a generalist 3D base across Maya, Houdini/Solaris/USD and Nuke.
                </p>
                <p>
                  On <em className="text-ink">Afloat</em>, our final degree short film, I lead
                  the lighting direction: colorscript, master lighting rigs, Solaris/USD scene
                  assembly and the Nuke compositing templates the team works from.
                </p>
                <p>
                  I&apos;m now looking for a 150-hour curricular internship, ideally in
                  animation, then advertising or games.
                </p>
              </div>
              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-3">
                <div>
                  <dt className="text-sm text-muted">Focus</dt>
                  <dd className="mt-1 font-medium">Lighting &amp; compositing</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">Base</dt>
                  <dd className="mt-1 font-medium">Barcelona</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">Education</dt>
                  <dd className="mt-1 font-medium">La Salle URL, 2023 — present</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="border-t border-line py-16 sm:py-20">
          <h2 className="font-display text-4xl font-medium tracking-tight">Skills</h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-3">
            {skills.map((group) => (
              <div key={group.title} className="border-t-2 border-ink pt-5">
                <h3 className="font-medium">{group.title}</h3>
                <ul className="mt-4 space-y-2.5 leading-relaxed text-muted">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-10 text-muted">
            Catalan and Spanish, native. English for technical communication in production.
          </p>
        </section>

        <section id="contact" className="border-t border-line py-16 sm:py-24">
          <h2 className="max-w-2xl font-display text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
            Open to a 150-hour internship in lighting &amp; compositing.
          </h2>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-8 inline-block text-xl font-medium text-accent hover:underline sm:text-2xl"
          >
            {EMAIL}
          </a>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line px-5 py-2.5 font-medium transition-colors hover:border-ink"
            >
              LinkedIn ↗
            </a>
            <a
              href={ARTSTATION}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line px-5 py-2.5 font-medium transition-colors hover:border-ink"
            >
              ArtStation ↗
            </a>
            <a
              href="/cv.pdf"
              download="Alex_del_Pino_CV.pdf"
              className="rounded-full border border-line px-5 py-2.5 font-medium transition-colors hover:border-ink"
            >
              Download CV ↓
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-muted sm:px-8">
          <p>© 2026 Alex del Pino Sempere</p>
          <p>Lighting &amp; compositing · Barcelona</p>
        </div>
      </footer>
    </div>
  );
}
