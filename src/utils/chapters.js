export const CHAPTERS = [
  {
    id: "top",
    index: "00",
    code: "CH.00",
    era: "EST. 2018",
    railLabel: { en: "00 PROLOGUE", id: "00 PROLOG" },
    navLabel: { en: "00 // PROLOGUE", id: "00 // PROLOG" },
    title: { en: "Archive Prologue", id: "Prolog Arsip" },
    subtitle: {
      en: "Connecting systems, design, and code",
      id: "Menghubungkan systems, design, and code",
    },
  },
  {
    id: "about",
    index: "01",
    code: "CH.01",
    era: "2018 · ORIGIN",
    railLabel: { en: "01 ABOUT", id: "01 TENTANG" },
    navLabel: { en: "01 // ABOUT", id: "01 // TENTANG" },
    title: { en: "Background & Journey", id: "Latar Belakang & Perjalanan" },
    subtitle: {
      en: "Racks, terminals, and cloud foundations",
      id: "Rak server, terminal, dan fondasi cloud",
    },
  },
  {
    id: "experience",
    index: "02",
    code: "CH.02",
    era: { en: "2019 – PRESENT", id: "2019 – SEKARANG" },
    railLabel: { en: "02 EXP", id: "02 KARIER" },
    navLabel: { en: "02 // EXPERIENCE", id: "02 // PENGALAMAN" },
    title: { en: "Experience Ledger", id: "Riwayat Pengalaman" },
    subtitle: {
      en: "From static web to daily production apps",
      id: "Dari web statis ke aplikasi produksi harian",
    },
  },
  {
    id: "projects",
    index: "03",
    code: "CH.03",
    era: { en: "SELECTED BUILDS", id: "KARYA PILIHAN" },
    railLabel: { en: "03 WORK", id: "03 KARYA" },
    navLabel: { en: "03 // PROJECTS", id: "03 // PROYEK" },
    title: { en: "Selected Projects", id: "Proyek Pilihan" },
    subtitle: {
      en: "Shipped payloads and architecture notes",
      id: "Karya terpasang dan catatan arsitektur",
    },
  },
  {
    id: "contact",
    index: "04",
    code: "CH.04",
    era: { en: "COLOPHON", id: "KOLOFON" },
    railLabel: { en: "04 SEAL", id: "04 KONTAK" },
    navLabel: { en: "04 // CONTACT", id: "04 // KONTAK" },
    title: { en: "Connect & Brief", id: "Kontak & Brief" },
    subtitle: {
      en: "Direct channels and project brief builder",
      id: "Kanal langsung dan penyusun brief proyek",
    },
  },
];

export const getChapterById = (id) =>
  CHAPTERS.find((chapter) => chapter.id === id) || CHAPTERS[0];

export const getChapterIndex = (id) =>
  CHAPTERS.findIndex((chapter) => chapter.id === id);
