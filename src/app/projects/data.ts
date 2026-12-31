import type { StaticImageData } from "next/image";
import ClaudeBuddy from "@/assets/thumbnails/claudeBuddy.jpg";
import Boopaste from "@/assets/thumbnails/boopaste.jpg";
import Caciques from "@/assets/thumbnails/caciques.jpg";
import FlorDePitanga from "@/assets/thumbnails/florDePitanga.jpg";
import LaunchGrid from "@/assets/thumbnails/launchGrid.jpg";
import Kore from "@/assets/thumbnails/kore.jpg";
import MinhaTesoura from "@/assets/thumbnails/minhaTesoura.jpg";
import RestartTouchbar from "@/assets/thumbnails/restartTouchbar.jpg";
import NexoKore from "@/assets/thumbnails/nexokore.jpg";
import VitoriaBotelho from "@/assets/thumbnails/vitoriaBotelho.jpg";
import links from "./links.json";

const devicon = (path: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}.svg`;

const tech = (name: string, path: string, className?: string) => ({
  name,
  titleicon: name,
  alt: `${name} Icon`,
  src: devicon(path),
  className,
});

const nextJs = tech("NextJs", "nextjs/nextjs-original");
const typeScript = tech("TypeScript", "typescript/typescript-original");
const tailwind = tech("TailwindCSS", "tailwindcss/tailwindcss-original");
const firebase = tech("Firebase", "firebase/firebase-plain");
const prisma = tech("Prisma", "prisma/prisma-original", "dark:invert");
const postgres = tech("PostgreSQL", "postgresql/postgresql-original");
const threeJs = tech("Three.js", "threejs/threejs-original", "dark:invert");
const rust = tech("Rust", "rust/rust-original", "dark:invert");
const homebrew = tech("Homebrew", "homebrew/homebrew-original");
const swift = tech("Swift", "swift/swift-original");
const shell = tech("Shell", "bash/bash-original", "dark:invert");
const html = tech("HTML", "html5/html5-original");
const css = tech("CSS", "css3/css3-original");
const javaScript = tech("JavaScript", "javascript/javascript-original");

export type Project = {
  // também é a chave da descrição em messages/*.json (Projects.descriptions)
  id: keyof typeof links;
  title: string;
  image: StaticImageData;
  demo?: string;
  // sem repository = código fechado
  repository?: string;
  icons: ReturnType<typeof tech>[];
};

const project = (
  id: Project["id"],
  title: string,
  image: StaticImageData,
  icons: Project["icons"],
): Project => ({ id, title, image, icons, ...links[id] });

export const featuredProjects: [Project[], Project[]] = [
  // linha de cima (2 colunas)
  [
    project("kore", "Kore", Kore, [nextJs, typeScript, tailwind, firebase]),
    project("boopaste", "boopaste", Boopaste, [
      rust,
      homebrew,
      nextJs,
      typeScript,
      tailwind,
    ]),
  ],
  // linha de baixo (3 colunas)
  [
    project("nexoKore", "NexoKore", NexoKore, [
      nextJs,
      typeScript,
      tailwind,
      threeJs,
    ]),
    project("minhaTesoura", "Minha Tesoura", MinhaTesoura, [
      nextJs,
      typeScript,
      tailwind,
      prisma,
      postgres,
    ]),
    project("florDePitanga", "Flor de Pitanga Kids", FlorDePitanga, [
      nextJs,
      typeScript,
      tailwind,
      prisma,
      postgres,
    ]),
  ],
];

// aparecem só na página /projects
export const moreProjects: Project[] = [
  project("caciques", "Barbearia Cacique's", Caciques, [
    nextJs,
    typeScript,
    tailwind,
    prisma,
    postgres,
  ]),
  project("vitoriaBotelho", "Portfólio Vitória Botelho", VitoriaBotelho, [
    html,
    css,
    javaScript,
  ]),
  project("launchGrid", "LaunchGrid", LaunchGrid, [swift, shell]),
  project("claudeBuddy", "Claude Buddy", ClaudeBuddy, [swift, shell]),
  project("restartTouchbar", "restart-touchbar", RestartTouchbar, [shell]),
];

export const allProjects: Project[] = [
  ...featuredProjects.flat(),
  ...moreProjects,
];

export const technologies = Array.from(
  new Set(allProjects.flatMap(({ icons }) => icons.map(({ name }) => name))),
).sort((a, b) => a.localeCompare(b));
