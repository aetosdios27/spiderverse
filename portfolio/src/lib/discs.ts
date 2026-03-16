import type { Disc } from "@/types";

export const DISCS: Record<string, Disc> = {
  A: {
    side: "A",
    title: "ABOUT ME",
    subtitle: "Pushpendra Singh",
    rpm: "33⅓",
    halftoneAngle: 15,
    artPath: "/art/cover-a.png",

    tracks: [
      { number: "01", title: "Origin Story", duration: "2:14" },
      { number: "02", title: "What I'm Building", duration: "3:47" },
      { number: "03", title: "What I Care About", duration: "4:02" },
    ],

    colors: {
      base: "#120707",
      cover: "#7a0d0d",
      label: "#B01515",
      labelRim: "#780000",
      labelInner: "#E0182A",
      accent: "#FF5050",
      cmykC: "#00E5FF",
      cmykM: "#FF00BB",
      groove1: "#3D0A0A",
      groove2: "#230606",
      speedLine: "#8B0D0D",
      titleColor: "#FFFFFF",
      subColor: "#FFCCCC",
      badgeBg: "#780000",
      badgeText: "#FFD0D0",
    },

    panels: [
      {
        type: "caption",
        content:
          "Jaipur, Rajasthan. 4th semester. Building things that actually work.",
        position: "top-left",
      },
      {
        type: "speech",
        content:
          "Why does every notes app need the internet just to save a file? I got annoyed enough to fix it.",
        position: "center",
        emphasis: true,
      },
      {
        type: "thought",
        content:
          "Local-first. Offline-capable. Fast enough to feel instant. That's the bar.",
        position: "bottom-right",
      },
      {
        type: "sfx",
        content: "KRAKOOM",
        position: "top-right",
        emphasis: true,
      },
      {
        type: "caption",
        content:
          "Rust in the back. TypeScript up front. SQLite doing things SQLite was not designed to do.",
        position: "bottom-left",
      },
    ],

    detail:
      "B.Tech CSE @ Manipal University Jaipur, expected Oct 2028. " +
      "Currently in 4th semester. Building WebNotes — a local-first, " +
      "cross-platform notes system that actually respects your data. " +
      "Obsessed with correctness, performance, and software that works " +
      "without begging for a WiFi signal.",

    soundRefs: {
      ambient: "/sounds/lofi-a.mp3",
      needleDrop: "/sounds/needle-drop.mp3",
      spinUp: "/sounds/spin-up.mp3",
    },
  },

  B: {
    side: "B",
    title: "PROJECTS",
    subtitle: "Systems & Web",
    rpm: "45",
    halftoneAngle: 47,
    artPath: "/art/cover-b.png",

    tracks: [
      { number: "01", title: "WebNotes — Local-First Notes", duration: "5:12" },
      { number: "02", title: "Uniway — Campus Navigation", duration: "3:28" },
      { number: "03", title: "More on GitHub", duration: "∞" },
    ],

    colors: {
      base: "#050814",
      cover: "#081240",
      label: "#1420BB",
      labelRim: "#0A1278",
      labelInner: "#1E2EDD",
      accent: "#44AAFF",
      cmykC: "#FF9A00",
      cmykM: "#FF00EE",
      groove1: "#0A1240",
      groove2: "#06092A",
      speedLine: "#1E38CC",
      titleColor: "#FFEE00",
      subColor: "#99BBFF",
      badgeBg: "#0A1278",
      badgeText: "#AACCFF",
    },

    panels: [
      {
        type: "caption",
        content:
          "WebNotes. Rust backend. Next.js frontend. They talk through Tauri. No Electron. No overhead.",
        position: "top-left",
      },
      {
        type: "sfx",
        content: "47ms",
        position: "top-right",
        emphasis: true,
      },
      {
        type: "speech",
        content:
          "FTS5 full-text search across thousands of notes. Locally. Sub-50 milliseconds. Every time.",
        position: "center",
        emphasis: true,
      },
      {
        type: "caption",
        content:
          "UUID collisions. Optimistic rollbacks. Dual-write consistency. Solved. Documented. Shipped.",
        position: "bottom-left",
      },
      {
        type: "caption",
        content:
          "Uniway: Leaflet + Next.js. Complex campus layouts. Sustained 60fps on mobile.",
        position: "bottom-right",
      },
    ],

    detail:
      "WebNotes: Tauri v2 + Next.js 15 App Router. Custom offline-first sync " +
      "engine using tRPC and Zustand. Solved UUID collisions, optimistic rollbacks, " +
      "dual-write consistency across SQLite + PostgreSQL. FTS5 full-text search, " +
      "sub-50ms queries. ProseMirror + Tiptap extended with CodeMirror 6 for " +
      "IDE-grade code editing. REST→tRPC migration cut boilerplate by ~40%." +
      "\n\n" +
      "Uniway: Campus navigation for high-traffic university events. " +
      "Leaflet + Next.js dynamic mapping. Optimised for sustained 60fps on mobile.",

    soundRefs: {
      ambient: "/sounds/lofi-b.mp3",
      needleDrop: "/sounds/needle-drop.mp3",
      spinUp: "/sounds/spin-up.mp3",
    },
  },

  C: {
    side: "C",
    title: "RESUME",
    subtitle: "B.Tech CSE · MUJ",
    rpm: "78",
    halftoneAngle: 28,
    artPath: "/art/cover-c.png",

    tracks: [
      { number: "01", title: "Education & Timeline", duration: "1:00" },
      { number: "02", title: "Languages & Stack", duration: "2:30" },
      { number: "03", title: "Core Concepts", duration: "3:15" },
    ],

    colors: {
      base: "#080808",
      cover: "#181500",
      label: "#C8A000",
      labelRim: "#A08000",
      labelInner: "#E0B800",
      accent: "#FFDA3A",
      cmykC: "#F5C842",
      cmykM: "#EEEEEE",
      groove1: "#1A1700",
      groove2: "#111000",
      speedLine: "#C8A000",
      titleColor: "#F5C842",
      subColor: "#C8A840",
      badgeBg: "#181600",
      badgeText: "#C8A000",
    },

    panels: [
      {
        type: "caption",
        content:
          "Manipal University Jaipur. B.Tech Computer Science. Expected Oct 2028.",
        position: "top-left",
      },
      {
        type: "caption",
        content: "Languages: Rust · TypeScript · C++ · Python · SQL",
        position: "top-right",
      },
      {
        type: "caption",
        content: "Frameworks: Tauri v2 · Next.js 15 · Node.js · React",
        position: "center",
      },
      {
        type: "caption",
        content: "Backend & Data: tRPC · Prisma · SQLite · PostgreSQL · Zod",
        position: "bottom-left",
      },
      {
        type: "thought",
        content:
          "Local-First Architecture · FTS5 Indexing · Optimistic Concurrency · Distributed State Sync",
        position: "bottom-right",
        emphasis: true,
      },
    ],

    detail:
      "Manipal University Jaipur — B.Tech CSE, Expected Oct 2028, 4th Semester.\n\n" +
      "Languages: Rust, TypeScript, C++, Python, SQL\n" +
      "Frameworks & Runtimes: Tauri v2, Next.js 15 (App Router), Node.js, React\n" +
      "Backend & Data: tRPC, Prisma, SQLite (Embedded), PostgreSQL, Zod\n" +
      "Core Concepts: Local-First Architecture, FTS5 Indexing, Optimistic Concurrency, Distributed State Sync\n" +
      "Tools: Git, Linux, Vercel, GitHub Actions",

    soundRefs: {
      ambient: "/sounds/lofi-c.mp3",
      needleDrop: "/sounds/needle-drop.mp3",
      spinUp: "/sounds/spin-up.mp3",
    },
  },

  D: {
    side: "D",
    title: "CONTACT",
    subtitle: "Let's Connect",
    rpm: "33⅓",
    halftoneAngle: 62,
    artPath: "/art/cover-d.png",

    tracks: [
      { number: "01", title: "GitHub: aetosdios", duration: "∞" },
      { number: "02", title: "LinkedIn", duration: "∞" },
      { number: "03", title: "aetosdios.xyz", duration: "∞" },
    ],

    colors: {
      base: "#090414",
      cover: "#200338",
      label: "#AA0F68",
      labelRim: "#780848",
      labelInner: "#D01878",
      accent: "#FF50CC",
      cmykC: "#00E5FF",
      cmykM: "#AA00FF",
      groove1: "#26043C",
      groove2: "#170328",
      speedLine: "#C00E72",
      titleColor: "#FFFFFF",
      subColor: "#FFAADD",
      badgeBg: "#780848",
      badgeText: "#FFAADD",
    },

    panels: [
      {
        type: "caption",
        content:
          "Jaipur, Rajasthan · 8829023213 · pushpendrasinghcs@outlook.com",
        position: "top-left",
      },
      {
        type: "speech",
        content:
          "Open to interesting problems. Collaboration. A conversation about distributed systems over chai.",
        position: "center",
        emphasis: true,
      },
      {
        type: "caption",
        content: "github.com/aetosdios",
        position: "top-right",
      },
      {
        type: "caption",
        content: "aetosdios.xyz",
        position: "bottom-left",
      },
      {
        type: "sfx",
        content: "PING!",
        position: "bottom-right",
        emphasis: true,
      },
    ],

    detail:
      "pushpendrasinghcs@outlook.com\n" +
      "+91 8829023213\n" +
      "Jaipur, Rajasthan\n\n" +
      "GitHub: github.com/aetosdios\n" +
      "Site: aetosdios.xyz\n\n" +
      "Always open to interesting problems, collaboration, " +
      "or a conversation about distributed systems, local-first architecture, " +
      "or why SQLite is underrated.",

    soundRefs: {
      ambient: "/sounds/lofi-d.mp3",
      needleDrop: "/sounds/needle-drop.mp3",
      spinUp: "/sounds/spin-up.mp3",
    },
  },
};

export const DISC_ORDER: Array<keyof typeof DISCS> = ["A", "B", "C", "D"];

export const getDisc = (side: keyof typeof DISCS) => DISCS[side];
