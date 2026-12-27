import { useEffect, useRef, useState } from "react";

const REEL_ID = "El22b4yI3Ik";
const REEL = `https://www.youtube.com/watch?v=${REEL_ID}`;
/* Drop a .mp4/.mov in /public and set this path to play the reel from GitHub instead of YouTube. */
const REEL_VIDEO_SRC = "";
const REEL_POSTER = "/images/projects/al/render-final-comp.jpg";
const EMAIL = "aldepix.art@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/aldepix/";
const ARTSTATION = "https://aldepix.artstation.com";
const INSTAGRAM = "https://www.instagram.com/aldepix/";
const X_PROFILE = "https://x.com/aldelpix";

/* Simple flat coral mark, one colour. Same shape as /public/favicon.svg. */
function CoralIcon() {
  return (
    <svg className="brand-icon" viewBox="0 0 64 64" width="26" height="26" aria-hidden="true" focusable="false" style={{ flex: "none" }} fill="#f5eedd">
      <path d="M27 58 C25 50 18 46 13 42 C9 39 11 33 16 34 C21 35 25 39 27 43 C26 36 21 30 20 23 C19 17 25 14 28 19 C30 22 31 26 31 30 C31 22 30 14 34 9 C37 5 43 8 42 14 C41 20 38 25 37 31 C39 26 43 22 47 23 C52 24 52 30 48 34 C45 37 41 39 39 43 C43 42 48 42 51 45 C55 48 52 54 47 53 C42 52 38 54 36 58 Z" />
    </svg>
  );
}

type Project = {
  id: string; title: string; kind: string; year: string; role: string;
  blurb: string; image: string; imageAlt: string; imagePosition: string;
  tools: string[]; details: string[]; note?: string; artstationUrl: string; videoId?: string;
  gallery: { src: string; cap: string }[];
};

/* Order by image strength; Afloat is one project among equals, still a WIP colorscript. */
const projects: Project[] = [
  {
    id: "atic",
    artstationUrl: "https://aldepix.artstation.com",
    title: "Atic Interior Lighting",
    kind: "Lighting & compositing",
    year: "June 2025",
    role: "Set dressing, lighting, compositing",
    blurb:
      "An attic relit as a Coco-inspired interior: purple TV light against warm candlelight, matched to reference in Nuke.",
    image: "/images/projects/al/render-final-comp.jpg",
    imageAlt: "Attic interior lit by candles and purple television light, character with guitar seen from behind",
    imagePosition: "50% 50%",
    gallery: [
      { src: "/images/projects/al/render-final-comp.jpg", cap: "Final composite" },
      { src: "/images/projects/al/render-beauty.jpg", cap: "Beauty render" },
      { src: "/images/projects/al/lit3b-alex.jpg", cap: "Lighting" },
      { src: "/images/projects/al/breakdownc.jpg", cap: "Breakdown" },
      { src: "/images/projects/al/reference.jpg", cap: "Reference" },
      { src: "/images/projects/al/background.jpg", cap: "Background" },
      { src: "/images/projects/al/background-adjustments.jpg", cap: "Background adjustments" },
      { src: "/images/projects/al/character.jpg", cap: "Character" },
      { src: "/images/projects/al/character-adjustments.jpg", cap: "Character adjustments" },
      { src: "/images/projects/al/candles.jpg", cap: "Candles" },
    ],
    tools: ["Maya", "Arnold", "Nuke"],
    details: [
      "Set dressing and mood lighting, inspired by Coco.",
      "Purple TV bounce against warm candlelight.",
      "Glow, bloom and colour matched in Nuke.",
    ],
  },
  {
    id: "valsNocturn",
    artstationUrl: "https://aldepix.artstation.com",
    title: "El Vals Nocturn",
    kind: "Short film · La Salle",
    year: "January — June 2025",
    role: "Lighting & Environment",
    blurb:
      "Environment and scene lighting for a nocturnal short film: moonlight keys against warm practicals, finished in Nuke.",
    image: "/images/projects/evn/render01.jpg",
    imageAlt: "Close-up of a glossy blue violin under cool moonlight",
    imagePosition: "50% 45%",
    gallery: [
      { src: "/images/projects/evn/render01.jpg", cap: "Render01" },
      { src: "/images/projects/evn/render02.jpg", cap: "Render02" },
      { src: "/images/projects/evn/render03.jpg", cap: "Render03" },
      { src: "/images/projects/evn/render04.jpg", cap: "Render04" },
      { src: "/images/projects/evn/render05.jpg", cap: "Render05" },
      { src: "/images/projects/evn/render06.jpg", cap: "Render06" },
      { src: "/images/projects/evn/render07.jpg", cap: "Render07" },
      { src: "/images/projects/evn/render08.jpg", cap: "Render08" },
      { src: "/images/projects/evn/render09.jpg", cap: "Render09" },
    ],
    tools: ["Maya", "Arnold", "Nuke"],
    details: [
      "Lit interior and exterior night environments.",
      "Moonlight keys balanced with warm practicals.",
      "Final composites with haze and lens feel.",
    ],
  },
  {
    id: "matchMovie",
    artstationUrl: "https://aldepix.artstation.com",
    title: "Lighting Match Movie",
    kind: "Lighting & compositing",
    year: "January 2025",
    role: "Character lighting & compositing",
    blurb:
      "Character lighting and look development matched to a frame from the animated film KPop Demon Hunters, finished with grain and halation in Nuke.",
    image: "/images/projects/mmkdh/final.jpg",
    imageAlt: "Character portrait with teal rim light and magenta accents against a dark background",
    imagePosition: "46% 40%",
    gallery: [
      { src: "/images/projects/mmkdh/final.jpg", cap: "Final" },
      { src: "/images/projects/mmkdh/reference.jpg", cap: "Reference" },
      { src: "/images/projects/mmkdh/key.jpg", cap: "Key" },
      { src: "/images/projects/mmkdh/fill.jpg", cap: "Fill" },
      { src: "/images/projects/mmkdh/eyes-key.jpg", cap: "Eyes — key light" },
      { src: "/images/projects/mmkdh/eyes-indirect-spec.jpg", cap: "Eyes — indirect specular" },
      { src: "/images/projects/mmkdh/fill-tooth.jpg", cap: "Fill — tooth detail" },
    ],
    tools: ["Maya", "Arnold", "Nuke"],
    details: [
      "Lighting and palette matched to a KPop Demon Hunters frame.",
      "Skin SSS and rim ratios tuned to match the animated reference.",
      "Grain, halation and grade in Nuke.",
    ],
  },
  {
    id: "afloat",
    artstationUrl: "https://aldepix.artstation.com",
    title: "Afloat",
    kind: "Short film · La Salle",
    year: "September 2025 — present",
    role: "Lead Lighting Artist · Modeling & Pipeline",
    blurb:
      "I lead the lighting — colorscript, character and environment light, and the lighting setup the team renders and composites from — and I also work on modeling and pipeline.",
    image: "/images/projects/aft/concept.jpg",
    imageAlt: "Afloat concept art: Mia underwater among goldfish, bubbles and seaweed",
    imagePosition: "78% 50%",
    gallery: [
      { src: "/images/projects/aft/concept.jpg", cap: "Key visual" },
      { src: "/images/projects/aft/portada.jpg", cap: "Colorscript" },
      { src: "/images/projects/aft/mia.jpg", cap: "Mia" },
      { src: "/images/projects/aft/andre.jpg", cap: "Andre" },
      { src: "/images/projects/aft/guppy.jpg", cap: "Guppy" },
      { src: "/images/projects/aft/props.jpg", cap: "Props" },
    ],
    tools: ["Maya", "Houdini / Solaris", "USD", "Nuke"],
    details: [
      "Colorscript and overall lighting direction.",
      "Solaris/USD assembly and master lighting rigs.",
      "Nuke templates unifying atmosphere and grade.",
      "Modeling and pipeline work alongside the lighting.",
    ],
    note: "In production at La Salle. Premiere planned for September 2027 at Phenomena Experience. Still shown: colorscript, work in progress.",
  },
  {
    id: "bipBob",
    videoId: "XHU4N0AVex8",
    artstationUrl: "https://aldepix.artstation.com",
    title: "Bip Bob Splash",
    kind: "Teaser · La Salle",
    year: "May — June 2024",
    role: "Environment · Pipeline · Style Research",
    blurb:
      "I built the bar environment for this cocktail teaser, set up the pipeline and researched the style the team worked from.",
    image: "/images/projects/bbs/final-shot.jpg",
    imageAlt: "Bip Bob, a white robot bartender with a bow tie, hands raised in a bar",
    imagePosition: "50% 78%",
    gallery: [
      { src: "/images/projects/bbs/final-shot.jpg", cap: "Final shot" },
      { src: "/images/projects/bbs/finalshot02.jpg", cap: "Final shot 02" },
      { src: "/images/projects/bbs/shot.jpg", cap: "Shot" },
      { src: "/images/projects/bbs/shot02.jpg", cap: "Shot02" },
      { src: "/images/projects/bbs/shot03.jpg", cap: "Shot03" },
      { src: "/images/projects/bbs/char.jpg", cap: "Character" },
      { src: "/images/projects/bbs/bar-test01.jpg", cap: "Bar test 01" },
      { src: "/images/projects/bbs/bar-test02.jpg", cap: "Bar test 02" },
      { src: "/images/projects/bbs/bar-test03.jpg", cap: "Bar test 03" },
    ],
    tools: ["Blender", "Nuke"],
    details: [
      "Bar environment / set built for the teaser.",
      "Pipeline set up for the team.",
      "Style research and visual references.",
    ],
  },
  {
    id: "destiFinal",
    videoId: "aIDsPHAbTzw",
    artstationUrl: "https://aldepix.artstation.com",
    title: "El Destí Final",
    kind: "Teaser · La Salle",
    year: "September 2024 — January 2025",
    role: "3D Generalist / VFX",
    blurb:
      "Scene assembly, lighting and compositing across departments, developing the painterly final look of the teaser.",
    image: "/images/projects/edf/portada.jpg",
    imageAlt: "A figure standing before a wall of painterly panels, one of them burning",
    imagePosition: "55% 45%",
    gallery: [
      { src: "/images/projects/edf/portada.jpg", cap: "Key visual" },
      { src: "/images/projects/edf/esglesia.jpg", cap: "Church" },
      { src: "/images/projects/edf/esglesia-foc.jpg", cap: "Church on fire" },
      { src: "/images/projects/edf/quadres-habitacio.jpg", cap: "Paintings room" },
      { src: "/images/projects/edf/pintor-pintant-pantalla.jpg", cap: "Painter at the screen" },
      { src: "/images/projects/edf/poble-enfadat.jpg", cap: "Angry village" },
      { src: "/images/projects/edf/poble-enfadat02.jpg", cap: "Angry village 02" },
    ],
    tools: ["Maya", "Houdini", "Nuke"],
    details: [
      "Multi-department assets assembled into render layers.",
      "Painterly shading and comp treatment in Nuke.",
      "FX integrated into the final shots.",
    ],
  },
];

/* Traditional vertical portfolio: cream editorial + Apple clarity. */


const ACCENTS = ["#f0b35e","#6ec3df","#f28bb4","#b7a3f7","#7fd6c2","#f0835a"];
const DISCIPLINES = ["Lighting", "Compositing", "FX", "Modeling", "Texturing", "Video editing", "Color"];
const TOOLS = ["Maya", "Arnold", "Houdini · Solaris · Karma", "Nuke", "Blender", "RenderMan", "Substance Painter", "USD"];


type Lang = "en" | "ca" | "es";
const T: Record<Lang, Record<string,string>> = {
 en:{work:"Work",reel:"Reel",about:"About",contact:"Contact",downloadCv:"Download CV",portfolio:"Portfolio",
  headline:"3D / VFX Artist",headlineSub:"· Lighting & Compositing at the center",
  heroPara:"3D Animation & VFX Artist focused on Lighting, Compositing and FX. Experienced in building and lighting 3D scenes, creating FX simulations, and developing stylized looks through compositing. Skilled in Maya, Blender, Houdini, Solaris/USD and Nuke, with a strong focus on lighting, compositing and visual development. I lead the lighting on Afloat and I'm open to a 150-hour internship in Barcelona, animation first.",
  seeWork:"See the work",watchReel:"Watch the reel",workKicker:"01 · Work",workTitle:"Selected work,",workTitleEm:"created by me.",
  workSub:"Click any project to see what I did on it.",reelKicker:"02 · Reel",reelTitle:"The reel.",reelTitleEm:"One minute.",
  reelSub:"Lighting and compositing, shot by shot.",watchYt:"Watch reel",disciplines:"Disciplines",tools:"Tools",
  tl1:"Lead Lighting Artist, Afloat (La Salle)",tl2:"Animation & VFX degree, La Salle URL",tl3:"Shorts & teasers: El Vals Nocturn, Bip Bob, El Destí Final",
  aboutKicker:"03 · About",aboutTitle:"Hello! I'm",aboutLead:"I'm a 3D/VFX artist who loves creating. Lighting and compositing are my center, but I work across the whole shot: FX, modeling, texturing, video editing and color. I love cinema and how an image can tell a story; that is what I try to bring to every project, with simple, honest work.",
  aboutPersonal:"Outside work, blue is my colour, music is always on, and I love making plans with people. In my free time I also enjoy experimenting with programming, AI and tools that make life easier — a hobby that keeps me curious.",based:"Based",basedV:"Barcelona area",looking:"Looking for",lookingV:"150h internship, animation first",center:"Center",centerV:"Lighting & compositing",also:"Also",alsoV:"FX · Modeling · Texturing · Video editing · Color",aboutPhotoAlt:"Portrait of Alex del Pino",
  contactKicker:"04 · Contact",contactTitle:"Let's light",contactTitleEm:"the next shot.",
  contactLead:"Looking for a 150-hour internship in Barcelona, animation first. If my light fits your world, say hello.",
  footer:"Alex del Pino · @aldepix · 3D / VFX · Lighting & Compositing · Barcelona",
  aboutProject:"About this project",whatIDid:"What I did",viewArt:"View on ArtStation",watchVideo:"Watch the video",scrollHint:"Scroll",placeholder:"Placeholder",
  ph1:"Placeholder — breakdown / detail frame to add",ph2:"Placeholder — final frame / comp pass to add",
  reelCap:"Reel · Watch",playReel:"Play the reel",close:"Close project",prev:"Previous project",next:"Next project",image:"Image",projectImages:"Project images",open:"Open",sections:"Sections",projects:"Projects"},
 ca:{work:"Projectes",reel:"Reel",about:"Sobre mi",contact:"Contacte",downloadCv:"Descarrega el CV",portfolio:"Portafoli",
  headline:"Artista 3D / VFX",headlineSub:"· Lighting i compositing al centre",
  heroPara:"Artista d'animació 3D i VFX centrat en Lighting, Compositing i FX. Amb experiència construint i il·luminant escenes 3D, creant simulacions FX i desenvolupant looks estilitzats a través del compositing. Amb domini de Maya, Blender, Houdini, Solaris/USD i Nuke, i un fort focus en lighting, compositing i desenvolupament visual. Lidero el lighting d'Afloat i busco unes pràctiques de 150 hores a Barcelona, animació primer.",
  seeWork:"Veure els projectes",watchReel:"Veure la reel",workKicker:"01 · Projectes",workTitle:"Projectes seleccionats,",workTitleEm:"creats per mi.",
  workSub:"Clica qualsevol projecte per veure què hi he fet.",reelKicker:"02 · Reel",reelTitle:"La reel.",reelTitleEm:"Un minut.",
  reelSub:"Lighting i compositing, pla a pla.",watchYt:"Veure la reel",disciplines:"Disciplines",tools:"Eines",
  tl1:"Lead Lighting Artist, Afloat (La Salle)",tl2:"Grau d'Animació i VFX, La Salle URL",tl3:"Curts i teasers: El Vals Nocturn, Bip Bob, El Destí Final",
  aboutKicker:"03 · Sobre mi",aboutTitle:"Hola! Sóc l'",aboutLead:"Sóc artista 3D/VFX i m'encanta crear. El lighting i el compositing són el meu centre, però treballo en tot el pla: FX, modeling, texturing, edició de vídeo i color. M'encanta el cinema i com una imatge pot explicar una història; això és el que intento aportar a cada projecte, amb feina simple i honesta.",
  aboutPersonal:"Fora de la feina, el blau és el meu color, la música sempre sona i m'encanta fer plans amb la gent. Al meu temps lliure també gaudeixo experimentant amb programació, IA i eines que em fan la vida més fàcil: un hobby que em manté curiós.",based:"Base",basedV:"Zona de Barcelona",looking:"Busco",lookingV:"Pràctiques de 150 h, animació primer",center:"Centre",centerV:"Lighting i compositing",also:"També",alsoV:"FX · Modeling · Texturing · Edició de vídeo · Color",aboutPhotoAlt:"Retrat d'Alex del Pino",
  contactKicker:"04 · Contacte",contactTitle:"Il·luminem",contactTitleEm:"el proper pla.",
  contactLead:"Busco unes pràctiques de 150 hores a Barcelona, animació primer. Si la meva llum encaixa amb el teu món, digues hola.",
  footer:"Alex del Pino · @aldepix · 3D / VFX · Lighting i compositing · Barcelona",
  aboutProject:"Sobre aquest projecte",whatIDid:"Què hi he fet",viewArt:"Veure a ArtStation",watchVideo:"Veure el vídeo",scrollHint:"Fes scroll",placeholder:"Placeholder",
  ph1:"Placeholder — breakdown / detall per afegir",ph2:"Placeholder — pla final / comp per afegir",
  reelCap:"Reel · Veure",playReel:"Reprodueix la reel",close:"Tanca el projecte",prev:"Projecte anterior",next:"Projecte següent",image:"Imatge",projectImages:"Imatges del projecte",open:"Obre",sections:"Seccions",projects:"Projectes"},
 es:{work:"Proyectos",reel:"Reel",about:"Sobre mí",contact:"Contacto",downloadCv:"Descargar CV",portfolio:"Portafolio",
  headline:"Artista 3D / VFX",headlineSub:"· Lighting y compositing en el centro",
  heroPara:"Artista de animación 3D y VFX centrado en Lighting, Compositing y FX. Con experiencia construyendo e iluminando escenas 3D, creando simulaciones FX y desarrollando looks estilizados a través del compositing. Con dominio de Maya, Blender, Houdini, Solaris/USD y Nuke, y un fuerte enfoque en lighting, compositing y desarrollo visual. Lidero el lighting de Afloat y busco unas prácticas de 150 horas en Barcelona, animación primero.",
  seeWork:"Ver los proyectos",watchReel:"Ver la reel",workKicker:"01 · Proyectos",workTitle:"Proyectos seleccionados,",workTitleEm:"creados por mí.",
  workSub:"Haz clic en cualquier proyecto para ver qué hice en él.",reelKicker:"02 · Reel",reelTitle:"La reel.",reelTitleEm:"Un minuto.",
  reelSub:"Lighting y compositing, plano a plano.",watchYt:"Ver la reel",disciplines:"Disciplinas",tools:"Herramientas",
  tl1:"Lead Lighting Artist, Afloat (La Salle)",tl2:"Grado de Animación y VFX, La Salle URL",tl3:"Cortos y teasers: El Vals Nocturn, Bip Bob, El Destí Final",
  aboutKicker:"03 · Sobre mí",aboutTitle:"¡Hola! Soy",aboutLead:"Soy artista 3D/VFX y me encanta crear. El lighting y el compositing son mi centro, pero trabajo en todo el plano: FX, modeling, texturing, edición de vídeo y color. Me encanta el cine y cómo una imagen puede contar una historia; eso es lo que intento aportar a cada proyecto, con trabajo simple y honesto.",
  aboutPersonal:"Fuera del trabajo, el azul es mi color, la música siempre suena y me encanta hacer planes con la gente. En mi tiempo libre también disfruto experimentando con programación, IA y herramientas que me hacen la vida más fácil: un hobby que me mantiene curioso.",based:"Base",basedV:"Zona de Barcelona",looking:"Busco",lookingV:"Prácticas de 150 h, animación primero",center:"Centro",centerV:"Lighting y compositing",also:"También",alsoV:"FX · Modeling · Texturing · Edición de vídeo · Color",aboutPhotoAlt:"Retrato de Alex del Pino",
  contactKicker:"04 · Contacto",contactTitle:"Iluminemos",contactTitleEm:"el próximo plano.",
  contactLead:"Busco unas prácticas de 150 horas en Barcelona, animación primero. Si mi luz encaja con tu mundo, di hola.",
  footer:"Alex del Pino · @aldepix · 3D / VFX · Lighting y compositing · Barcelona",
  aboutProject:"Sobre este proyecto",whatIDid:"Qué hice",viewArt:"Ver en ArtStation",watchVideo:"Ver el vídeo",scrollHint:"Haz scroll",placeholder:"Placeholder",
  ph1:"Placeholder — breakdown / detalle por añadir",ph2:"Placeholder — plano final / comp por añadir",
  reelCap:"Reel · Ver",playReel:"Reproducir la reel",close:"Cerrar el proyecto",prev:"Proyecto anterior",next:"Proyecto siguiente",image:"Imagen",projectImages:"Imágenes del proyecto",open:"Abrir",sections:"Secciones",projects:"Proyectos"},
};
const DISC_I18N: Record<Lang,string[]> = {en:DISCIPLINES,ca:["Lighting","Compositing","FX","Modeling","Texturing","Edició de vídeo","Color"],es:["Lighting","Compositing","FX","Modeling","Texturing","Edición de vídeo","Color"]};
type ProjI18n={kind:string;year:string;role:string;blurb:string;details:string[];note?:string};
const P_I18N: Record<string,Partial<Record<Lang,ProjI18n>>> = {
 atic:{ca:{kind:"Lighting i compositing",year:"Juny 2025",role:"Set dressing, lighting, compositing",blurb:"Un àtic reil·luminat com un interior inspirat en Coco: llum lila de TV contra llum càlida d'espelmes, ajustat a referència a Nuke.",details:["Set dressing i lighting d'ambient, inspirat en Coco.","Rebot lila de TV contra llum càlida d'espelmes.","Glow, bloom i color ajustats a Nuke."]},
       es:{kind:"Lighting y compositing",year:"Junio 2025",role:"Set dressing, lighting, compositing",blurb:"Un ático reiluminado como un interior inspirado en Coco: luz morada de TV contra luz cálida de velas, ajustado a referencia en Nuke.",details:["Set dressing y lighting de ambiente, inspirado en Coco.","Rebote morado de TV contra luz cálida de velas.","Glow, bloom y color ajustados en Nuke."]}},
 valsNocturn:{ca:{kind:"Curtmetratge · La Salle",year:"Gener — juny 2025",role:"Lighting i Environment",blurb:"Lighting d'entorns i escenes per a un curt nocturn: llum de lluna contra pràctics càlids, acabat a Nuke.",details:["Entorns nocturns interiors i exteriors il·luminats.","Llum de lluna equilibrada amb pràctics càlids.","Comps finals amb boira i sensació de lent."]},
       es:{kind:"Cortometraje · La Salle",year:"Enero — junio 2025",role:"Lighting y Environment",blurb:"Lighting de entornos y escenas para un corto nocturno: luz de luna contra prácticos cálidos, acabado en Nuke.",details:["Entornos nocturnos interiores y exteriores iluminados.","Luz de luna equilibrada con prácticos cálidos.","Comps finales con niebla y sensación de lente."]}},
 matchMovie:{ca:{kind:"Lighting i compositing",year:"Gener 2025",role:"Character lighting i compositing",blurb:"Lighting de personatge i look development ajustats a un fotograma de la pel·lícula d'animació KPop Demon Hunters, acabat amb gra i halació a Nuke.",details:["Lighting i paleta ajustats a un fotograma de KPop Demon Hunters.","SSS de pell i ratios de rim ajustats a la referència animada.","Gra, halació i grade a Nuke."]},
       es:{kind:"Lighting y compositing",year:"Enero 2025",role:"Character lighting y compositing",blurb:"Lighting de personaje y look development ajustados a un fotograma de la película de animación KPop Demon Hunters, acabado con grano y halación en Nuke.",details:["Lighting y paleta ajustados a un fotograma de KPop Demon Hunters.","SSS de piel y ratios de rim ajustados a la referencia animada.","Grano, halación y grade en Nuke."]}},
 afloat:{ca:{kind:"Curtmetratge · La Salle",year:"Setembre 2025 — actualitat",role:"Lead Lighting Artist · Modeling i Pipeline",blurb:"Lidero el lighting —colorscript, llum de personatges i entorns, i el setup de lighting des del qual l'equip renderitza i composita— i també faig modeling i pipeline.",details:["Colorscript i direcció general de lighting.","Muntatge Solaris/USD i rigs mestres de lighting.","Plantilles de Nuke que unifiquen atmosfera i grade.","Modeling i pipeline, a més del lighting."],note:"En producció a La Salle. Estrena prevista el setembre de 2027 a Phenomena Experience. Encara es mostra: colorscript, en progrés."},
       es:{kind:"Cortometraje · La Salle",year:"Septiembre 2025 — actualidad",role:"Lead Lighting Artist · Modeling y Pipeline",blurb:"Lidero el lighting —colorscript, luz de personajes y entornos, y el setup de lighting desde el que el equipo renderiza y composita— y también hago modeling y pipeline.",details:["Colorscript y dirección general de lighting.","Montaje Solaris/USD y rigs maestros de lighting.","Plantillas de Nuke que unifican atmósfera y grade.","Modeling y pipeline, además del lighting."],note:"En producción en La Salle. Estreno previsto en septiembre de 2027 en Phenomena Experience. Aún se muestra: colorscript, en progreso."}},
 bipBob:{ca:{kind:"Teaser · La Salle",year:"Maig — juny 2024",role:"Escenari · Pipeline · Style Research",blurb:"Vaig fer l'escenari del bar per a aquest teaser de còctels, vaig muntar el pipeline i vaig fer la recerca d'estil de la qual va treballar l'equip.",details:["Escenari del bar construït per al teaser.","Pipeline muntat per a l'equip.","Recerca d'estil i referències visuals."]},
       es:{kind:"Teaser · La Salle",year:"Mayo — junio 2024",role:"Escenario · Pipeline · Style Research",blurb:"Hice el escenario del bar para este teaser de cócteles, monté el pipeline e hice la investigación de estilo desde la que trabajó el equipo.",details:["Escenario del bar construido para el teaser.","Pipeline montado para el equipo.","Investigación de estilo y referencias visuales."]}},
 destiFinal:{ca:{kind:"Teaser · La Salle",year:"Setembre 2024 — gener 2025",role:"Generalista 3D / VFX",blurb:"Muntatge d'escenes, lighting i compositing entre departaments, desenvolupant el look pictòric final del teaser.",details:["Assets de diversos departaments muntats en render layers.","Shading pictòric i tractament de comp a Nuke.","FX integrat als plans finals."]},
       es:{kind:"Teaser · La Salle",year:"Septiembre 2024 — enero 2025",role:"Generalista 3D / VFX",blurb:"Montaje de escenas, lighting y compositing entre departamentos, desarrollando el look pictórico final del teaser.",details:["Assets de varios departamentos montados en render layers.","Shading pictórico y tratamiento de comp en Nuke.","FX integrado en los planos finales."]}},
};
function localize(p:Project,lang:Lang):Project{const t=P_I18N[p.id]?.[lang];return t?{...p,...t}:p;}

function Arrow({ dir = "ne" }: { dir?: "ne" | "down" | "right" }) {
  const d = dir === "down" ? "M12 4v14m0 0 6-6m-6 6-6-6" : dir === "right" ? "M4 12h14m0 0-6-6m6 6-6 6" : "M6 18 18 6m0 0H9m9 0v9";
  return (<svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>);
}

function ReelPlayer({ t }: { t: Record<string,string> }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="reel">
      {REEL_VIDEO_SRC ? (
        <video src={REEL_VIDEO_SRC} poster={REEL_POSTER} controls playsInline preload="metadata" aria-label="Alex del Pino reel" />
      ) : playing ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${REEL_ID}?autoplay=1&rel=0`}
          title="Alex del Pino — Lighting & Compositing Reel"
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={t.playReel} className="reel-play">
          <img src={REEL_POSTER} alt="" width={1280} height={720} loading="lazy" decoding="async" />
          <span className="play-dot" aria-hidden="true">▶</span>
          <span className="reel-cap">{t.reelCap}</span>
        </button>
      )}
    </div>
  );
}

function ProjectOverlay({ project, index, onClose, onOpen, t }: {
  project: Project; index: number; onClose: () => void; onOpen: (id: string) => void; t: Record<string,string>;
}) {
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const [slide, setSlide] = useState(0);
  const [playingVideo, setPlayingVideo] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const slides = project.gallery.map((g, i) => ({
    src: g.src, pos: i === 0 ? project.imagePosition : "50% 50%",
    cap: i === 0 ? project.imageAlt : g.cap, placeholder: false,
  }));
  const cur = slides[slide];
  const thumbsRef = useRef<HTMLDivElement>(null);
  const wheelLock = useRef(0);
  const wheelAcc = useRef(0);
  const swipeX = useRef<number | null>(null);
  const goSlide = (dir: number) => {
    setPlayingVideo(false);
    setSlide((s) => (s + dir + slides.length) % slides.length);
  };
  useEffect(() => {
    thumbsRef.current?.children[slide]?.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
    if (slide !== 0) setShowHint(false);
  }, [slide]);
  useEffect(() => { const id = setTimeout(() => setShowHint(false), 4500); return () => clearTimeout(id); }, []);
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={project.title}>
      <button type="button" className="overlay-side overlay-side-l" onClick={() => onOpen(prev.id)} aria-label={`${t.prev}: ${prev.title}`}><span>←</span><small>{prev.title}</small></button>
      <div className="overlay-card">
        <button type="button" className="overlay-close" onClick={onClose} aria-label={t.close}>✕</button>
        <div className="slideshow"
          onWheel={(e) => {
            if (playingVideo || slides.length < 2) return;
            const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
            if (!d) return;
            wheelAcc.current += d;
            const now = Date.now();
            if (Math.abs(wheelAcc.current) < 24 || now - wheelLock.current < 380) return;
            wheelLock.current = now;
            goSlide(wheelAcc.current > 0 ? 1 : -1);
            wheelAcc.current = 0;
          }}
          onPointerDown={(e) => { swipeX.current = e.clientX; }}
          onPointerUp={(e) => {
            if (swipeX.current === null || playingVideo) return;
            const dx = e.clientX - swipeX.current;
            swipeX.current = null;
            if (Math.abs(dx) > 48) goSlide(dx < 0 ? 1 : -1);
          }}
          onPointerCancel={() => { swipeX.current = null; }}>
          {playingVideo && project.videoId ? (
            <div style={{ aspectRatio: "16 / 9", width: "100%" }}>
              <iframe src={`https://www.youtube-nocookie.com/embed/${project.videoId}?autoplay=1&rel=0`}
                title={`${project.title} — ${t.watchVideo}`}
                allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen loading="lazy"
                style={{ width: "100%", height: "100%", border: 0, display: "block" }} />
            </div>
          ) : (
            <img key={slide} src={cur.src} alt={cur.cap} style={{ objectPosition: cur.pos }} className="overlay-img slide-in" />
          )}
          {!playingVideo && cur.placeholder ? <span className="slide-tag">{t.placeholder}</span> : null}
          {playingVideo ? null : <p className="slide-cap">{cur.cap}</p>}
          {!playingVideo && slides.length > 1 ? <span className={showHint ? "scroll-hint" : "scroll-hint gone"} aria-hidden="true"><span className="scroll-hint-mouse"><span className="scroll-hint-wheel" /></span>{t.scrollHint}</span> : null}
          <div className="slide-thumbs" role="tablist" aria-label={t.projectImages} ref={thumbsRef}
            onWheel={(e) => { e.stopPropagation(); e.currentTarget.scrollLeft += e.deltaY + e.deltaX; }}
            onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()}>
            {slides.map((sl, i) => (
              <button key={i} type="button" role="tab" aria-selected={slide === i} className={slide === i ? "thumb on" : "thumb"}
                onClick={() => { setSlide(i); setPlayingVideo(false); }} aria-label={`${t.image} ${i + 1}`}>
                <img src={sl.src} alt="" style={{ objectPosition: sl.pos }} />
              </button>
            ))}
          </div>
        </div>
        <div className="overlay-body">
          <p className="kicker">{project.kind} · {project.year}</p>
          <h3>{project.title}</h3>
          <p className="overlay-role">{project.role}</p>
          <div className="overlay-cols">
            <div><h4>{t.aboutProject}</h4><p>{project.blurb}</p>{project.note ? <p className="overlay-note">{project.note}</p> : null}</div>
            <div><h4>{t.whatIDid}</h4><ul>{project.details.map((d) => <li key={d}>✓ {d}</li>)}</ul></div>
          </div>
          <div className="chip-row">{project.tools.map((t) => <span key={t} className="chip">{t}</span>)}</div>
          <div className="overlay-actions">
            {project.videoId ? (
              <button type="button" className="btn btn-primary" onClick={() => setPlayingVideo(true)} aria-label={`${t.watchVideo}: ${project.title}`}>▶ {t.watchVideo}</button>
            ) : null}
            <a className="btn btn-primary" href={project.artstationUrl} target="_blank" rel="noopener noreferrer">{t.viewArt} <Arrow /></a>
          </div>
        </div>
      </div>
      <button type="button" className="overlay-side overlay-side-r" onClick={() => onOpen(next.id)} aria-label={`${t.next}: ${next.title}`}><span>→</span><small>{next.title}</small></button>
    </div>
  );
}

export function Portfolio() {
  const [lang, setLang] = useState<Lang>("en");
  const t = T[lang];
  const L = projects.map((p) => localize(p, lang));
  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-lang") as Lang | null;
    if (saved && T[saved]) setLang(saved);
    else { const b = navigator.language.slice(0,2); if (b === "ca" || b === "es") setLang(b); }
  }, []);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setIntro(false); setEntered(true); return; }
    document.body.style.overflow = "hidden";
    const started = Date.now();
    const tick = window.setInterval(() => setProgress((v) => Math.min(90, v + Math.random() * 14)), 120);
    const preload = projects.map((pr) => new Promise<void>((res) => { const im = new Image(); im.onload = () => res(); im.onerror = () => res(); im.src = pr.image; }));
    const done = Promise.all(preload);
    const timeout = new Promise<void>((res) => window.setTimeout(res, 2600));
    Promise.race([done, timeout]).then(() => {
      const wait = Math.max(0, 950 - (Date.now() - started));
      window.setTimeout(() => {
        window.clearInterval(tick); setProgress(100);
        window.setTimeout(() => { setIntro(false); setEntered(true); document.body.style.overflow = ""; }, 320);
      }, wait);
    });
    return () => { window.clearInterval(tick); document.body.style.overflow = ""; };
  }, []);
  const chooseLang = (l: Lang) => { setLang(l); window.localStorage.setItem("portfolio-lang", l); document.documentElement.lang = l; };
  const onDarkMove = (e: React.MouseEvent<HTMLElement>) => { const el = e.currentTarget; const r = el.getBoundingClientRect(); el.style.setProperty("--mx", `${e.clientX - r.left}px`); el.style.setProperty("--my", `${e.clientY - r.top}px`); };
  const [openId, setOpenId] = useState<string | null>(null);
  const [intro, setIntro] = useState(true);
  const [entered, setEntered] = useState(false);
  const [progress, setProgress] = useState(0);
  const scrollRef = useRef(0);
  const heroRef = useRef<HTMLElement | null>(null);
  const onHeroMove = (e: React.MouseEvent) => { const el = heroRef.current; if (!el) return; const r = el.getBoundingClientRect(); el.style.setProperty("--mx", `${e.clientX - r.left}px`); el.style.setProperty("--my", `${e.clientY - r.top}px`); };
  const openIndex = projects.findIndex((p) => p.id === openId);

  useEffect(() => {
    const m = window.location.hash.match(/^#project-(.+)$/);
    if (m && projects.some((p) => p.id === m[1])) setOpenId(m[1]);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!openId) return;
      if (e.key === "Escape") closeProject();
      if (e.key === "ArrowRight") setOpenId(projects[(openIndex + 1) % projects.length].id);
      if (e.key === "ArrowLeft") setOpenId(projects[(openIndex - 1 + projects.length) % projects.length].id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId, openIndex]);

  const openProject = (id: string) => {
    if (!openId) scrollRef.current = window.scrollY;
    setOpenId(id); window.history.replaceState(null, "", `#project-${id}`);
  };
  const closeProject = () => {
    setOpenId(null); window.history.replaceState(null, "", window.location.pathname);
    const y = scrollRef.current;
    requestAnimationFrame(() => window.scrollTo({ top: y, behavior: "auto" }));
  };
  useEffect(() => {
    if (!openId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prevOverflow; };
  }, [openId]);

  return (
    <div className="page">
      {intro ? (
        <div className="intro" role="status" aria-label="Loading portfolio">
          <div className="intro-cross" aria-hidden="true" />
          <p className="intro-kicker">3D / VFX · Lighting &amp; Compositing</p>
          <p className="intro-name">Alex<br />Del Pino</p>
          <div className="intro-bar" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
          <p className="intro-pct">{Math.round(progress)}%</p>
        </div>
      ) : null}
      <header className="topbar">
        <a className="brand" href="#top" style={{ display: "inline-flex", alignItems: "center", gap: 9 }}><CoralIcon />Alex del Pino <span className="brand-sub">{t.portfolio}</span></a>
        <nav aria-label={t.sections} className="menu">
          <a href="#work">{t.work}</a><a href="#reel">{t.reel}</a><a href="#about">{t.about}</a><a href="#contact">{t.contact}</a>
        </nav>
        <div className="lang-switch" role="group" aria-label="Language / Idioma">
          {(["ca","es","en"] as Lang[]).map((l) => (
            <button key={l} type="button" className={lang === l ? "lang-btn on" : "lang-btn"} onClick={() => chooseLang(l)} aria-pressed={lang === l}>{l.toUpperCase()}</button>
          ))}
        </div>
        <a className="btn btn-small btn-header" href="/cv.pdf" download>{t.downloadCv}</a>
      </header>

      <main id="top">
        {/* HERO — poster composition he loved, cleaned */}
        <section className={entered ? "hero entered" : "hero"} ref={heroRef} onMouseMove={onHeroMove} aria-label="Alex del Pino, 3D and VFX artist">
          <div className="hero-cross" aria-hidden="true" />
          <span className="corner corner-tl">Lighting</span>
          <span className="corner corner-tr">Compositing</span>
          <span className="corner corner-bl">Barcelona</span>
          <span className="corner corner-br">FX · Color</span>
          <div className="hero-inner">
            <p className="hero-headline">{t.headline} <span>{t.headlineSub}</span></p>
            <h1 className="hero-title">Alex<br />Del Pino</h1>
            <div className="hero-cards" role="list" aria-label={t.projects}>
              {L.map((proj, i) => (
                <button key={proj.id} type="button" role="listitem" className="hero-card"
                  style={{ ["--accent" as string]: ACCENTS[i % ACCENTS.length], ["--i" as string]: i }}
                  onClick={() => openProject(proj.id)} aria-label={`${t.open} ${proj.title}`}>
                  <img src={proj.image} alt={proj.imageAlt} loading={i < 3 ? "eager" : "lazy"} decoding="async"
                    style={{ objectPosition: proj.imagePosition }} />
                  <span className="hero-ring" aria-hidden="true" />
                  <span className="hero-card-meta"><small>{proj.kind}</small>{proj.title}</span>
                </button>
              ))}
            </div>
<p className="hero-para">{t.heroPara}</p>
            <div className="cta-row">
              <a className="btn btn-hero-primary" href="#work">{t.seeWork}</a>
              <a className="btn btn-hero-ghost" href="#reel">{t.watchReel}</a>
              <a className="btn btn-hero-ghost" href="/cv.pdf" download>CV <Arrow dir="down" /></a>
            </div>
          </div>
        </section>

        {/* 01 WORK — familiar grid, images first */}
        <section id="work" className="section" aria-label="Work">
          <div className="wrap wrap-wide">
            <p className="kicker reveal">{t.workKicker}</p>
            <h2 className="reveal">{t.workTitle} <em>{t.workTitleEm}</em></h2>
            <p className="sub reveal">{t.workSub}</p>
            <div className="masonry">
              {L.map((p, i) => (
                <button key={p.id} type="button" className={`work-card reveal reveal-${i % 3}`}
                  onClick={() => openProject(p.id)} aria-label={`${t.open} ${p.title}`}>
                  <img src={p.image} alt={p.imageAlt} loading="lazy" decoding="async" style={{ objectPosition: p.imagePosition }} />
                  <span className="work-meta"><strong>{p.title}</strong><span className="work-role">{p.role}</span><span className="work-date">{p.year}</span></span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 02 REEL — one message, big image, two buttons (Apple) */}
        <section id="reel" className="section section-dark" aria-label={t.reel} onMouseMove={onDarkMove}>
          <div className="dark-cross" aria-hidden="true" />
          <div className="wrap center">
            <p className="kicker kicker-sky reveal">{t.reelKicker}</p>
            <h2 className="reveal">{t.reelTitle} <em>{t.reelTitleEm}</em></h2>
            <p className="sub sub-light reveal">{t.reelSub}</p>
            <div className="reveal"><ReelPlayer t={t} /></div>
            <div className="cta-row reveal">
              <a className="btn btn-reel" href={REEL} target="_blank" rel="noopener noreferrer">{t.watchYt}</a>
              <a className="btn btn-ghost-light" href="/cv.pdf" download>{t.downloadCv}</a>
            </div>
            <div className="proof-grid reveal">
              <div className="skills">
                <p className="proof-label">{t.disciplines}</p>
                <ol className="discipline-list">{DISC_I18N[lang].map((d) => <li key={d}>{d}</li>)}</ol>
                <p className="proof-label">{t.tools}</p>
                <div className="chip-row chip-row-dark">{TOOLS.map((t) => <span key={t} className="chip">{t}</span>)}</div>
              </div>
              <ul className="timeline">
                <li><strong>2025 —</strong> {t.tl1}</li>
                <li><strong>2023 — 2027</strong> {t.tl2}</li>
                <li><strong>2024 — 2025</strong> {t.tl3}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 03 ABOUT */}
        <section id="about" className="section" aria-label="About">
          <div className="wrap about-grid">
            <div className="about-photo reveal">
              <img src="/images/alex-del-pino.jpg" alt={t.aboutPhotoAlt} width={640} height={640} loading="lazy" decoding="async" style={{ objectPosition: "50% 35%" }} />
            </div>
            <div className="reveal">
              <p className="kicker">{t.aboutKicker}</p>
              <h2>{t.aboutTitle} <em>Alex.</em></h2>
              <p className="lead">{t.aboutLead}</p>
              <p className="lead">{t.aboutPersonal}</p>
              <div className="fact-grid">
                <div><small>{t.based}</small><strong>{t.basedV}</strong></div>
                <div><small>{t.looking}</small><strong>{t.lookingV}</strong></div>
                <div><small>{t.center}</small><strong>{t.centerV}</strong></div>
                <div><small>{t.also}</small><strong>{t.alsoV}</strong></div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 CONTACT — strong final */}
        <section id="contact" className="section section-dark contact" aria-label={t.contact} onMouseMove={onDarkMove}>
          <div className="dark-cross" aria-hidden="true" />
          <div className="wrap center">
            <p className="kicker kicker-sky reveal">{t.contactKicker}</p>
            <h2 className="contact-title reveal">{t.contactTitle}<br /><em>{t.contactTitleEm}</em></h2>
            <p className="lead lead-light reveal">{t.contactLead}</p>
            <a className="btn btn-big reveal" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <div className="cta-row social-row reveal">
              <a className="btn btn-ghost-light" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram <Arrow /></a>
              <a className="btn btn-ghost-light" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a>
              <a className="btn btn-ghost-light" href={X_PROFILE} target="_blank" rel="noopener noreferrer">X <Arrow /></a>
              <a className="btn btn-ghost-light" href={ARTSTATION} target="_blank" rel="noopener noreferrer">ArtStation <Arrow /></a>
            </div>
            <p className="footer-line">{t.footer}</p>
          </div>
        </section>
      </main>

      {openId && openIndex >= 0 ? (
        <ProjectOverlay key={openId + lang} t={t} project={L[openIndex]} index={openIndex} onClose={closeProject} onOpen={openProject} />
      ) : null}
    </div>
  );
}
