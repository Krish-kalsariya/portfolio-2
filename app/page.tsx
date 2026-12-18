"use client";

import { useState } from "react";
import FrozenKeyboard from "@/components/FrozenKeyboard";
import SmoothScroll from "@/components/smooth-scroll";
import Reveal from "@/components/Reveal";
import SectionNav from "@/components/SectionNav";
import CopyEmail from "@/components/CopyEmail";
import SeasonPicker from "@/components/SeasonPicker";
import LanguagePicker from "@/components/LanguagePicker";
import ContactForm from "@/components/ContactForm";
import ProjectModal, {
  type ProjectDetail,
} from "@/components/ProjectModal";
import { useLanguage } from "@/components/LanguageProvider";
import { useIsMobile } from "@/lib/useIsMobile";
import { SKILLS_FLAT } from "@/lib/skills";
import type { Lang } from "@/lib/i18n";

const EMAIL = "kalsariyakrish22@gmail.com";

// Localised content lives in `{ es, en }` objects inside these arrays so the
// page can be a straightforward array.map() at render time. Tech names stay
// as plain strings (they're brand names, not localised).
type Localised = { es: string; en: string };

type Project = ProjectDetail & {
  align: "left" | "right";
  section: "project1" | "project2" | "project3" | "project4";
};

const projects: Project[] = [
  {
    num: "01",
    name: {
      es: "Bookora - Librería en Línea",
      en: "Bookora - Online Book Store",
    },
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
    ],
    desc: {
      es: "Una librería en línea completa construida con el stack MERN, con paneles separados para administrador y usuario.",
      en: "A comprehensive MERN stack online bookstore with separate admin and user panels, featuring secure user flows.",
    },
    details: {
      es: "Plataforma completa de comercio electrónico de libros con autenticación de roles para administradores y usuarios mediante JWT, gestión de carrito de compras (CRUD) y seguimiento del estado del pedido.",
      en: "A full-fledged e-commerce platform for books featuring role-based dashboards for admins and users, secure JWT authentication, dynamic shopping cart CRUD operations, and comprehensive order tracking.",
    },
    url: "https://bookora-book-store-fronted.vercel.app/",
    media: [
      "/projects/bookora/landing.png",
    ],
    highlights: ["react", "nodedotjs", "express", "mongodb", "tailwindcss"],
    align: "left",
    section: "project1",
  },
  {
    num: "02",
    name: {
      es: "Brainera - Plataforma de Aprendizaje",
      en: "Brainera - Learning Management System",
    },
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
    ],
    desc: {
      es: "Plataforma LMS repleta de funciones que permite la compra de cursos, aprendizaje en video y cuestionarios interactivos.",
      en: "A feature-rich LMS platform enabling course purchasing, video-based learning, interactive quizzes, and certificates.",
    },
    details: {
      es: "Una solución completa de tecnología educativa (EdTech) construida con MERN. Incluye pasarela de pago para cursos, reproducción y seguimiento de módulos de video interactivos, un generador automatizado de certificados de finalización y cuestionarios calificados en tiempo real.",
      en: "An end-to-end EdTech solution built on the MERN stack. Features structured course purchasing, interactive video playback modules, real-time graded quiz systems, and automated certificate generation upon course completion.",
    },
    url: "https://brainera-lms-app.vercel.app/",
    media: [
      "/projects/brainera/landing.png",
    ],
    highlights: ["react", "nodedotjs", "express", "mongodb", "tailwindcss"],
    align: "right",
    section: "project2",
  },
  {
    num: "03",
    name: {
      es: "Tienda Shopify de Moda de Lujo",
      en: "Luxury Fashion Shopify Store",
    },
    stack: [
      "Shopify",
      "Liquid",
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
    desc: {
      es: "Tienda moderna de comercio electrónico de moda de lujo de alta gama con navegación y UX pulida. (Contraseña de la tienda: 123)",
      en: "Designed and developed a modern luxury fashion e-commerce website on Shopify with high-end premium UI/UX. (Store Password: 123)",
    },
    details: {
      es: "Una tienda de ropa de lujo construida con Liquid de Shopify y estilos personalizados. Ofrece colecciones de productos optimizadas, filtros avanzados de búsqueda, diseño altamente responsivo y una experiencia de compra diseñada para maximizar las conversiones.\n\n🔑 Contraseña de la tienda: 123",
      en: "Premium clothing store featuring deep customization of Shopify Liquid themes. Includes optimized collections, advanced product filters, highly responsive layouts, and conversion-focused checkout streams.\n\n🔑 Store Password: 123",
    },
    url: "https://fashion-cqzztlj3.myshopify.com/",
    media: [
      "/projects/fashion/landing.png",
    ],
    highlights: ["html5", "css", "javascript"],
    align: "left",
    section: "project3",
  },
  {
    num: "04",
    name: {
      es: "Aurelia Gems - Joyería Shopify",
      en: "Aurelia Gems - Jewelry Shopify Store",
    },
    stack: [
      "Shopify",
      "Liquid",
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
    desc: {
      es: "Sitio web de comercio electrónico premium para una marca de joyería fina, con un diseño elegante y lujoso. (Contraseña de la tienda: 123)",
      en: "Built a premium jewelry e-commerce website on Shopify featuring an elegant and luxurious brand design. (Store Password: 123)",
    },
    details: {
      es: "Tienda de comercio electrónico de lujo diseñada a medida para joyas finas. Implementa páginas de productos optimizadas para fotografía de alta resolución, gestión avanzada de colecciones y layouts responsivos con transiciones suaves.\n\n🔑 Contraseña de la tienda: 123",
      en: "An elegant e-commerce experience tailored for fine jewelry. Focuses on premium visual presentation, customizable Liquid page layouts, responsive collection organization, and high-performance load times.\n\n🔑 Store Password: 123",
    },
    url: "https://aurelia-gems-bubwuskv.myshopify.com/",
    media: [
      "/projects/aurelia/landing.png",
    ],
    highlights: ["html5", "css", "javascript"],
    align: "right",
    section: "project4",
  },
  {
    num: "05",
    name: {
      es: "Krish Kalsariya | Portafolio Full Stack",
      en: "Krish Kalsariya | Full Stack Developer Portfolio",
    },
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "MERN Stack",
    ],
    desc: {
      es: "Portafolio personal que muestra mis habilidades técnicas, experiencia profesional, proyectos MERN Stack y trabajo de desarrollo web.",
      en: "Explore my personal portfolio showcasing my technical skills, professional experience, MERN Stack projects, and web development work.",
    },
    details: {
      es: "Un portafolio personal completo diseñado para presentar mi trayectoria como desarrollador Full Stack, incluyendo proyectos con el stack MERN, experiencia profesional y habilidades técnicas clave.",
      en: "A comprehensive personal portfolio built to showcase my journey as a Full Stack Developer, highlighting MERN Stack applications, professional experience, and core technical skills.",
    },
    url: "https://kalsariya-krish.vercel.app/",
    media: [],
    highlights: ["react", "nextdotjs", "typescript", "tailwindcss"],
    align: "left",
    section: "project3",
  },
  {
    num: "06",
    name: {
      es: "MeridianX Trade | Sitio Web de Importación y Exportación",
      en: "MeridianX Trade | Import & Export Business Website",
    },
    stack: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "JavaScript",
    ],
    desc: {
      es: "Sitio web empresarial moderno diseñado para el comercio global de importación y exportación, con una interfaz profesional.",
      en: "A modern business website designed for global import and export trading, featuring a professional interface and business-focused presentation.",
    },
    details: {
      es: "Plataforma web corporativa orientada al comercio internacional de importación y exportación, con presentación enfocada en negocios, diseño responsivo y navegación clara para clientes globales.",
      en: "A corporate web platform tailored for international import and export trading, featuring a business-focused presentation, responsive layout, and clear navigation for global clients.",
    },
    url: "https://meridianxtrade.vercel.app/",
    media: [],
    highlights: ["react", "nextdotjs", "tailwindcss", "javascript"],
    align: "right",
    section: "project4",
  },
  {
    num: "07",
    name: {
      es: "Krish Kalsariya | Portafolio de Desarrollador",
      en: "Krish Kalsariya | Developer Portfolio",
    },
    stack: [
      "React",
      "Tailwind CSS",
      "JavaScript",
      "HTML5",
      "CSS3",
    ],
    desc: {
      es: "Portafolio personal de desarrollador que presenta mi perfil, experiencia técnica y trayectoria en el desarrollo web.",
      en: "A personal developer portfolio showcasing my profile, technical expertise, and web development journey.",
    },
    details: {
      es: "Portafolio web enfocado en presentar mi perfil profesional, dominio técnico y evolución en el desarrollo web moderno con una interfaz limpia y rápida.",
      en: "A personal developer portfolio focused on presenting my professional profile, technical expertise, and web development journey with a clean and responsive interface.",
    },
    url: "https://krish-kalsariya.vercel.app/",
    media: [],
    highlights: ["react", "tailwindcss", "javascript", "html5", "css"],
    align: "left",
    section: "project3",
  },
  {
    num: "08",
    name: {
      es: "Pixo | Plataforma Moderna de Juegos de Rompecabezas",
      en: "Pixo | Modern Puzzle Games Platform",
    },
    stack: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
    desc: {
      es: "Plataforma interactiva de juegos de rompecabezas diseñada para ofrecer una experiencia de juego atractiva con una interfaz moderna.",
      en: "An interactive puzzle gaming platform designed to deliver an engaging and enjoyable gaming experience with modern UI.",
    },
    details: {
      es: "Plataforma web interactiva dedicada a juegos de rompecabezas, construida con énfasis en la fluidez, controles intuitivos y una interfaz moderna y atractiva.",
      en: "An interactive web-based puzzle gaming platform built with a focus on smooth gameplay, intuitive controls, and a modern, engaging user interface.",
    },
    url: "https://pixo-games.vercel.app/",
    media: [],
    highlights: ["react", "javascript", "tailwindcss", "html5", "css"],
    align: "right",
    section: "project4",
  },
  {
    num: "09",
    name: {
      es: "ZenDocs | Espacio de Trabajo de Documentos con IA",
      en: "ZenDocs | AI Document Workspace",
    },
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
    ],
    desc: {
      es: "Espacio de trabajo de documentos impulsado por IA diseñado para simplificar tareas documentales con una interfaz moderna.",
      en: "An AI-powered document workspace designed to simplify document-related tasks with a modern and user-friendly interface.",
    },
    details: {
      es: "Espacio de trabajo inteligente para la gestión y edición de documentos con asistencia de IA, diseñado para agilizar flujos de trabajo documentales con una experiencia de usuario fluida.",
      en: "An intelligent AI-powered document workspace engineered to streamline document creation, organization, and editing tasks through a clean, user-friendly interface.",
    },
    url: "https://zendocs.vercel.app/",
    media: [],
    highlights: ["react", "nextdotjs", "typescript", "tailwindcss", "nodedotjs"],
    align: "left",
    section: "project3",
  },
  {
    num: "10",
    name: {
      es: "Shree Hari RMS | Sistema de Gestión",
      en: "Shree Hari RMS | Management System",
    },
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],
    desc: {
      es: "Sistema de gestión basado en la web desarrollado con un enfoque en flujos de trabajo digitales y una experiencia organizada.",
      en: "A web-based management system developed with a focus on digital workflows and an organized user experience.",
    },
    details: {
      es: "Sistema de gestión web diseñado para digitalizar procesos operativos y organizar flujos de trabajo diarios con una interfaz clara y eficiente.",
      en: "A web-based management system built to digitize operational processes and streamline daily workflows with an organized, efficient user experience.",
    },
    url: "https://shree-hari-sable.vercel.app/",
    media: [],
    highlights: ["react", "nodedotjs", "express", "mongodb", "tailwindcss"],
    align: "right",
    section: "project4",
  },
];

const experiences: Array<{
  role: Localised;
  company: string;
  period: Localised;
  location: Localised;
  summary: Localised;
  bullets: Localised[];
  stack: string[];
}> = [
    {
      role: { es: "Desarrollador Full Stack", en: "Full Stack Developer" },
      company: "Platinum Tech",
      period: { es: "16 de marzo de 2026 — 15 de julio de 2026", en: "March 16, 2026 — July 15, 2026" },
      location: { es: "Surat, Gujarat, India", en: "Surat, Gujarat, India" },
      summary: {
        es: "Trabajé como desarrollador Full Stack contribuyendo al diseño, desarrollo, pruebas y mantenimiento de aplicaciones web robustas.",
        en: "Contributed to the design, development, testing, and maintenance of web applications using modern full-stack web technologies.",
      },
      bullets: [
        {
          es: "Desarrollo de módulos e interfaces de usuario altamente responsivas con React y Next.js.",
          en: "Developed highly responsive user interfaces and modular layouts using React and Next.js."
        },
        {
          es: "Colaboración en la escritura de código limpio y estructurado de alta calidad siguiendo mejores prácticas.",
          en: "Collaborated on writing clean, structured, high-quality code adhering to industry standards."
        },
        {
          es: "Diseño de APIs RESTful utilizando Node, Express y bases de datos SQL / NoSQL.",
          en: "Designed and developed robust RESTful APIs using Node, Express, and SQL/NoSQL databases."
        }
      ],
      stack: ["React", "Next.js", "Node.js", "Express.js", "TypeScript", "SQL", "MongoDB"],
    },
    {
      role: { es: "Desarrollador Full Stack Pasante", en: "Full Stack Developer Intern" },
      company: "Platinum Tech",
      period: { es: "15 de diciembre de 2025 — 15 de marzo de 2026", en: "December 15, 2025 — March 15, 2026" },
      location: { es: "Surat, Gujarat, India", en: "Surat, Gujarat, India" },
      summary: {
        es: "Completé una pasantía intensiva de 3 meses construyendo aplicaciones web completas utilizando el stack MERN.",
        en: "Completed an intensive internship focusing on MERN stack web applications and API architectures."
      },
      bullets: [
        {
          es: "Desarrollo de APIs RESTful integradas con MongoDB y Express.",
          en: "Built and deployed robust RESTful APIs integrated with MongoDB and Express.js."
        },
        {
          es: "Implementación de mecanismos seguros de autenticación mediante JSON Web Tokens (JWT).",
          en: "Implemented secure authentication and authorization flows utilizing JSON Web Tokens (JWT)."
        },
        {
          es: "Optimización del rendimiento de la base de datos y diseño de esquemas eficientes.",
          en: "Optimized database query performance and designed efficient schemas for real-world projects."
        }
      ],
      stack: ["MongoDB", "Express.js", "React", "Node.js", "JWT", "REST APIs"],
    }
  ];

function pick<T>(loc: { es: T; en: T }, lang: Lang): T {
  return loc[lang];
}

// Hero name split per word so each can rise independently. Whitespace
// preserved as its own span so the line wraps naturally if needed.
function HeroWord({
  text,
  delay,
  className = "",
}: {
  text: string;
  delay: number;
  className?: string;
}) {
  return (
    <span className={`hero-word ${className}`}>
      <span style={{ animationDelay: `${delay}ms` }}>{text}</span>
    </span>
  );
}

export default function Home() {
  const { t, lang } = useLanguage();
  const isMobile = useIsMobile();
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <SmoothScroll>
      <div className="relative">
        {/* Desktop: persistent 3D scene fullscreen behind content. On mobile
            the canvas lives inside the hero instead (see below) so it scrolls
            away and the rest of the page is clean, fast 2D. */}
        {!isMobile && (
          <div className="fixed inset-0 z-0">
            <FrozenKeyboard />
          </div>
        )}

        {/* Header */}
        <header className="fixed top-0 inset-x-0 z-50 px-6 sm:px-10 md:px-14 py-5 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-3 pointer-events-auto">
            <span
              data-cursor="hover"
              className="text-sm font-semibold tracking-tight text-ice-100 whitespace-nowrap"
            >
              Krish Kalsariya
            </span>
            {/* Wrapper (not the pill itself) carries the hide: .status-pill
                hard-sets display:inline-flex, which beats Tailwind's .hidden
                due to CSS source order, so hiding must happen on a parent. */}
            <span className="hidden md:inline-flex">
              <span className="status-pill">{t("header.availability")}</span>
            </span>
          </div>
          <div className="flex items-center gap-2 pointer-events-auto">
            <SeasonPicker />
            <span className="hidden md:inline-flex">
              <a
                href="https://github.com/Krish-kalsariya"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="frost-btn !py-1.5 !px-3 !text-xs"
              >
                <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden>
                  <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                </svg>
                <span>GitHub</span>
              </a>
            </span>
            <LanguagePicker />
          </div>
        </header>

        <SectionNav />

        <main className="relative z-10 pointer-events-none">
          {/* Hero */}
          <section
            data-kb-section="hero"
            className="min-h-screen flex flex-col justify-center p-6 sm:p-10 md:p-14"
          >
            {/* Mobile-only 3D centerpiece. Lives inside the hero (scrolls away
                with it) and takes pointer events so keycaps are tappable. */}
            {isMobile && (
              <div className="w-full h-[34vh] mt-12 -mb-4 pointer-events-auto">
                <FrozenKeyboard mobile />
              </div>
            )}
            <div className="mt-2 md:mt-20">
              <p
                className="text-[11px] uppercase tracking-[0.3em] text-ice-300 mb-5 fade-in-up"
                style={{ ["--d" as string]: "0ms" }}
              >
                {t("hero.greeting")}
              </p>
              <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[8.5rem] font-bold tracking-[-0.03em] text-ice-50 leading-[0.92] whitespace-nowrap">
                <HeroWord text="Krish" delay={120} />
                <br />
                <HeroWord text="Kalsariya" delay={260} className="text-ice-400" />
              </h1>
              <p
                className="mt-8 text-base sm:text-lg md:text-xl text-ice-200 max-w-xl leading-relaxed fade-in-up"
                style={{ ["--d" as string]: "520ms" }}
              >
                {t("hero.roleLine")}
                <br />
                {t("hero.tagline")}
              </p>

              {/* CTAs */}
              <div
                className="mt-10 flex flex-wrap items-center gap-3 pointer-events-auto fade-in-up"
                style={{ ["--d" as string]: "700ms" }}
              >
                <a
                  href="/Krish_Kalsariya_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-btn frost-btn--primary"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
                    <path d="M14 3v5h5" />
                  </svg>
                  {t("hero.cv")}
                </a>
                <button
                  type="button"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-btn"
                  onClick={() =>
                    document
                      .querySelector<HTMLElement>(
                        '[data-kb-section="contact"]'
                      )
                      ?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                >
                  {t("hero.hire")}
                </button>
                {/* Mobile-only full-width break: forces the social icons onto
                    their own row below the two primary buttons. Hidden on md+
                    so desktop keeps everything on a single line. */}
                <div className="basis-full h-0 md:hidden" aria-hidden />
                <a
                  href="https://www.linkedin.com/in/krish-kalsariya"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-icon"
                  aria-label="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.4 0h4.37v1.92h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 6.99V22h-4.56v-6.59c0-1.57-.03-3.6-2.19-3.6-2.19 0-2.53 1.71-2.53 3.48V22H7.62V8z" />
                  </svg>
                </a>
                <a
                  href="https://github.com/Krish-kalsariya"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-icon"
                  aria-label="GitHub"
                >
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Animated scroll indicator at bottom */}
            <div
              className="mt-10 md:mt-auto flex items-center gap-3 fade-in-up"
              style={{ ["--d" as string]: "900ms" }}
            >
              <span className="scroll-indicator">
                <span>{t("hero.scroll")}</span>
                <span className="scroll-indicator__rail" />
              </span>
              <span className="text-[11px] uppercase tracking-[0.25em] text-ice-400 hidden sm:inline">
                {t("hero.keysHint")}
              </span>
            </div>
          </section>

          {/* Stack — desktop relies on the 200vh scroll + sticky title while
              the keyboard does the talking on hover. On mobile (md:) that
              choreography is gone, so we drop the tall scroll and render a
              real, legible skills grid with the same taglines. */}
          <section
            data-kb-section="stack"
            className="relative md:min-h-[200vh] p-6 sm:p-10 md:p-14"
          >
            <div className="relative md:h-[150vh]">
              <div className="md:sticky md:top-28 text-center">
                <Reveal>
                  <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                    {t("stack.title")}
                  </h2>
                </Reveal>
                <Reveal delay={120}>
                  <p className="mt-3 text-sm sm:text-base text-ice-400">
                    <span className="hidden md:inline">{t("stack.hint")}</span>
                    <span className="md:hidden">{t("stack.hintMobile")}</span>
                  </p>
                </Reveal>
              </div>

              {/* Mobile skills grid (recovers the hover interaction as static
                  content the keyboard can't surface on touch). */}
              {isMobile && (
                <div className="md:hidden mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 pointer-events-auto">
                  {SKILLS_FLAT.map((s) => (
                    <div
                      key={s.slug}
                      className="flex items-start gap-3 rounded-xl bg-ink-1/70 backdrop-blur-sm border border-ink-3 p-4"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="22"
                        height="22"
                        fill={`#${s.hex}`}
                        className="flex-none mt-0.5"
                        aria-hidden
                      >
                        <path d={s.path} />
                      </svg>
                      <div>
                        <p className="text-ice-50 font-medium text-sm">
                          {s.title}
                        </p>
                        <p className="text-ice-400 text-xs mt-0.5 leading-snug">
                          {t(`keyboard.taglines.${s.slug}`)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Experience — title is sticky at top-24 (feels anchored) but sits
              BEHIND the cards (z-0 vs. card wrapper's z-10), so as you scroll
              the card slides over the title. The section has no extra filler
              beyond the cards, so when you scroll past the last card the
              section ends and the title un-pins and exits the viewport at the
              same time — giving the "anchored then both disappear" feel. */}
          <section
            data-kb-section="experience"
            className="relative p-6 sm:p-10 md:p-14 pb-24"
          >
            <div className="sticky top-24 sm:top-28 text-center mb-12 sm:mb-16 z-0">
              <Reveal>
                <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                  {t("experience.title")}
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-3 text-sm sm:text-base text-ice-300">
                  {t("experience.subtitle")}
                </p>
              </Reveal>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              {experiences.map((exp, idx) => (
                <Reveal
                  key={`${exp.company}-${idx}`}
                  delay={idx * 120}
                  as="article"
                  className="relative rounded-2xl bg-ink-1/75 backdrop-blur-md border border-ink-3 p-6 sm:p-8 md:p-10 pointer-events-auto shadow-[0_8px_40px_-20px_rgba(0,0,0,0.6)]"
                >
                  <header className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-ice-50 tracking-tight">
                        {pick(exp.role, lang)}
                      </h3>
                      <p className="text-ice-400 font-medium mt-1">
                        {exp.company}
                        <span className="text-ice-500/80 font-normal">
                          {" · "}
                          {pick(exp.location, lang)}
                        </span>
                      </p>
                    </div>
                    <span className="font-mono text-xs text-ice-100 px-3 py-1 rounded-full border border-ice-700/70 bg-ink-2/60 whitespace-nowrap">
                      {pick(exp.period, lang)}
                    </span>
                  </header>

                  <p className="text-ice-200 leading-relaxed mb-5">
                    {pick(exp.summary, lang)}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {exp.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-ice-100 leading-relaxed"
                      >
                        <span className="mt-[0.65em] flex-none w-1.5 h-1.5 rounded-full bg-ice-400" />
                        <span>{pick(b, lang)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.stack.map((s) => (
                      <span
                        key={s}
                        data-cursor="hover"
                        className="frost-chip"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Projects */}
          {projects.map((p) => (
            <section
              key={p.num}
              data-kb-section={p.section}
              data-kb-highlights={(p.highlights ?? []).join(",")}
              className="relative py-20 md:min-h-screen flex items-center p-6 sm:p-10 md:p-14 overflow-hidden [content-visibility:auto] [contain-intrinsic-size:auto_100vh]"
            >
              <span
                aria-hidden
                className={`watermark hidden md:block top-1/2 -translate-y-1/2 ${p.align === "left" ? "right-[-2vw]" : "left-[-2vw]"
                  }`}
              >
                {p.num}
              </span>

              <div
                className={
                  p.align === "left"
                    ? "max-w-xl relative"
                    : // Right-aligned cards get extra right padding on md+ so
                    // the action buttons ("Ver más") don't sit under the
                    // fixed SectionNav dots on the right edge. On mobile they
                    // collapse to a normal left-aligned full-width card.
                    "max-w-xl relative md:ml-auto md:text-right md:mr-16 lg:mr-24"
                }
              >
                <Reveal>
                  <p className="font-mono text-sm text-ice-400 mb-3">
                    {p.num} · {t("projects.kicker")}
                  </p>
                </Reveal>
                <Reveal delay={80}>
                  <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ice-50 leading-[1.05] mb-4">
                    {pick(p.name, lang)}
                  </h2>
                </Reveal>
                {p.badge ? (
                  <Reveal delay={140}>
                    <span className="inline-block text-[10px] uppercase tracking-widest text-ice-300 border border-ice-700 rounded-full px-2 py-0.5 mb-4">
                      {pick(p.badge, lang)}
                    </span>
                  </Reveal>
                ) : null}
                <Reveal delay={180}>
                  <p className="text-base sm:text-lg text-ice-200 leading-relaxed mb-6">
                    {pick(p.desc, lang)}
                  </p>
                </Reveal>
                <Reveal delay={260}>
                  <div
                    className={
                      p.align === "right"
                        ? "flex flex-wrap gap-1.5 md:justify-end pointer-events-auto mb-5"
                        : "flex flex-wrap gap-1.5 pointer-events-auto mb-5"
                    }
                  >
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        data-cursor="hover"
                        className="frost-chip"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </Reveal>
                <Reveal delay={320}>
                  <div
                    className={
                      p.align === "right"
                        ? "flex md:justify-end pointer-events-auto"
                        : "flex pointer-events-auto"
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProject(p)}
                      data-cursor="hover"
                      data-magnetic
                      className="frost-btn"
                    >
                      {t("projects.viewMore")}
                      <svg
                        viewBox="0 0 24 24"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden
                      >
                        <path d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </Reveal>
              </div>
            </section>
          ))}

          {/* Contact — copy and form pinned to the left with frosted look */}
          <section
            data-kb-section="contact"
            className="relative py-24 md:min-h-screen flex flex-col justify-center p-6 sm:p-10 md:p-14 overflow-hidden"
          >
            <div className="max-w-2xl relative z-10">
              <Reveal>
                <p className="font-mono text-sm text-ice-400 mb-3">
                  {t("contact.kicker")}
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight text-ice-50 mb-4">
                  {t("contact.title")}
                </h2>
              </Reveal>
              <Reveal delay={160}>
                <p className="text-ice-200 mb-8">{t("contact.body")}</p>
              </Reveal>

              {/* Direct message contact form */}
              <Reveal delay={220}>
                <div className="p-6 sm:p-8 rounded-2xl bg-ink-2/60 border border-ice-300/20 backdrop-blur-xl shadow-2xl mb-8 pointer-events-auto">
                  <ContactForm />
                </div>
              </Reveal>

              <Reveal delay={300}>
                <div className="flex flex-wrap gap-3 pointer-events-auto">
                  <CopyEmail
                    email={EMAIL}
                    className="frost-btn frost-btn--primary"
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M3 7l9 6 9-6" />
                    </svg>
                    {t("contact.copyEmail")}
                  </CopyEmail>
                  <a
                    href={`mailto:${EMAIL}`}
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                    {t("contact.openMail")}
                  </a>
                  <a
                    href="https://github.com/Krish-kalsariya"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                    {t("contact.github")}
                  </a>
                  <a
                    href="https://www.linkedin.com/in/krish-kalsariya"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                    {t("contact.linkedin")}
                  </a>
                </div>
              </Reveal>
            </div>
            <Reveal delay={360}>
              <div className="mt-14 flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-ice-400">
                <p>{t("contact.footer")}</p>
              </div>
            </Reveal>
          </section>
        </main>

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      </div>
    </SmoothScroll>
  );
}
