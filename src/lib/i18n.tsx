"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";

export type Language = "id" | "en";

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

export const translations = {
  id: {
    // Nav
    "nav.home": "Beranda",
    "nav.services": "Keahlian",
    "nav.about": "Tentang",
    "nav.projects": "Proyek",
    "nav.certifications": "Sertifikasi",
    "nav.experience": "Pengalaman",
    "nav.contact": "Kontak",
    "nav.cta": "Hubungi Saya",
    "nav.openToWork": "Siap Bekerja",

    // Hero
    "hero.hello": "Siap bekerja · Makassar",
    "hero.im": "Saya ",
    "hero.name": "Kevin Tandrian,",
    "hero.roleTitle": "Web Developer & IT Support",
    "hero.basedIn": "Berbasis di Makassar, Indonesia",
    "hero.summary": "Saya lulusan Ilmu Komputer Universitas Atma Jaya Makassar (IPK 3,83) yang fokus membangun aplikasi web dengan Laravel, TypeScript, dan Node.js, serta menangani kebutuhan IT Support dari perawatan hardware hingga troubleshooting.",
    "hero.ctaProjects": "Lihat Portofolio",
    "hero.ctaContact": "Hubungi Saya",
    "hero.badgeDeveloper": "Web Developer",
    "hero.badgeSupport": "IT Support",

    // Services / Capabilities
    "services.badge": "Keahlian & Layanan",
    "services.title": "Hal yang Saya Kerjakan",
    "services.learnMore": "Lihat detail proyek",
    "services.webTitle": "Web Development",
    "services.webDesc": "Saya membangun antarmuka web dan backend REST API yang terhubung ke database relasional memakai Node.js, Express, TypeScript, Laravel, PostgreSQL, dan MySQL.",
    "services.supportTitle": "IT Support & Infrastruktur",
    "services.supportDesc": "Di sisi infrastruktur, saya menangani instalasi sistem operasi dan software, troubleshooting hardware, pemasangan jaringan LAN, konfigurasi Access Point, sampai printer sharing.",
    "services.aiTitle": "AI & Deep Learning",
    "services.aiDesc": "Dalam riset, saya melatih model neural network (ConvNeXt, Temporal Transformer, FFT, dan DANN) menggunakan PyTorch dan OpenCV untuk mendeteksi manipulasi video deepfake.",

    // About Section
    "about.badge": "Tentang Saya",
    "about.name": "Kevin Tandrian",
    "about.p1": "Saya lulusan Ilmu Komputer Universitas Atma Jaya Makassar dengan IPK 3,83. Sehari-hari, saya banyak berkutat di Web Development (front-end dan back-end) sekaligus IT Support untuk perawatan hardware dan troubleshooting, baik saat bekerja sendiri maupun berkolaborasi dalam tim.",
    "about.p2": "Saat mengerjakan skripsi, saya berhadapan dengan masalah akurasi deteksi deepfake yang sering turun ketika diuji pada dataset berbeda. Dari sana, saya merancang model gabungan spasial-frekuensi dan temporal transformer (ConvNeXt, Transformer, DANN, dan FFT) hingga mencapai rata-rata skor AUC 0.9238 lintas dataset. Di luar riset itu, saya aktif membangun sistem web menggunakan Laravel, TypeScript, Node.js, Tailwind CSS, dan PostgreSQL.",
    "about.p3": "Saya suka mencari tahu cara kerja sebuah sistem, dan menganggap setiap bug atau kendala teknis sebagai bagian dari proses belajar. Saat ini saya terbuka untuk peluang kerja penuh waktu di Makassar maupun relokasi.",
    "about.statGpa": "3.83",
    "about.statGpaDesc": "IPK (Skala 4.00)",
    "about.statResearch": "0.9238 AUC",
    "about.statResearchDesc": "Skor Riset Skripsi",
    "about.statDegree": "Sarjana Komputer",
    "about.statDegreeDesc": "Atma Jaya Makassar",
    "about.statStatus": "Full-Time Ready",
    "about.statStatusDesc": "Siap Onsite / Remote",

    // Projects
    "projects.badge": "Portofolio",
    "projects.title": "Proyek Pilihan & Studi Kasus",
    "projects.subtitle": "Beberapa proyek yang saya kerjakan beserta latar belakang masalah dan keputusan teknisnya.",
    "projects.viewCase": "Baca Studi Kasus",

    // Certifications
    "cert.badge": "Sertifikasi",
    "cert.title": "Sertifikasi Terverifikasi",
    "cert.desc": "Pelatihan dan sertifikasi teknis resmi dari Coursera (Meta) dan Dicoding Indonesia yang sudah saya selesaikan.",
    "cert.all": "Semua",
    "cert.web": "Web & Database",
    "cert.cloudAi": "Cloud & AI",
    "cert.tools": "Tools & Workflow",
    "cert.verify": "Verifikasi Kredensial",
    "cert.issued": "Diterbitkan",

    // Experience & Education
    "exp.badge": "Riwayat Kerja & Pendidikan",
    "exp.title": "Pengalaman Kerja & Pendidikan",
    "exp.workTitle": "Pengalaman Magang",
    "exp.internRole": "IT Support Intern",
    "exp.company": "PT. SuracoJaya AbadiMotor",
    "exp.period": "Agustus 2025 – Oktober 2025",
    "exp.internSummary": "Selama magang sebagai IT Support, saya menangani perawatan hardware komputer, instalasi sistem operasi maupun software, serta perakitan jaringan LAN kantor.",
    "exp.task1": "Menginstal dan mengonfigurasi sistem operasi serta software operasional perusahaan.",
    "exp.task2": "Melakukan troubleshooting dan perawatan perangkat keras (hardware) komputer.",
    "exp.task3": "Memasang jaringan LAN, mengonfigurasi Access Point, dan mengatur printer sharing.",
    "exp.task4": "Memberikan dukungan teknis harian bagi pengguna dan karyawan.",
    "exp.viewCert": "Lihat Sertifikat Magang",
    "exp.certModalTitle": "Sertifikat Magang - PT. SuracoJaya AbadiMotor",

    // Education
    "edu.badge": "Pendidikan",
    "edu.title": "Pendidikan Formal",
    "edu.univ": "Universitas Atma Jaya Makassar",
    "edu.major": "Sarjana Komputer (S.Kom) - Ilmu Komputer / Teknik Informatika",
    "edu.gpaBadge": "IPK: 3,83 / 4.00",
    "edu.gpaDesc": "Indeks Prestasi Kumulatif (IPK): 3,83 / 4.00",
    "edu.thesisTitle": "Riset Skripsi: Deteksi Video Deepfake Berbasis Pemodelan Spatiotemporal Menggunakan ConvNeXt dan Temporal Transformer",
    "edu.thesisDesc": "Saya merancang alat early screening untuk membantu verifikasi video jurnalistik dengan menggabungkan ConvNeXt-Small, 2D FFT, 3-Layer Transformer, DANN lintas 4 domain, dan Temperature Scaling (T = 4.2892) hingga mencapai rata-rata AUC 0.9238.",

    // Contact
    "contact.title": "Kontak & Diskusi",
    "contact.desc": "Saya terbuka untuk peluang kerja penuh waktu di bidang Web Development atau IT Support, baik di Makassar maupun relokasi.",
    "contact.waBtn": "Hubungi via WhatsApp",
    "contact.emailBtn": "Kirim Email",

    // Footer
    "footer.rights": "Hak cipta dilindungi",
  },
  en: {
    // Nav
    "nav.home": "Home",
    "nav.services": "Services",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.certifications": "Certificates",
    "nav.experience": "Experience",
    "nav.contact": "Contact",
    "nav.cta": "Contact Me",
    "nav.openToWork": "Open to Work",

    // Hero
    "hero.hello": "Open to work · Makassar",
    "hero.im": "I'm ",
    "hero.name": "Kevin Tandrian,",
    "hero.roleTitle": "Web Developer & IT Support",
    "hero.basedIn": "Based in Makassar, Indonesia",
    "hero.summary": "I'm a Computer Science graduate from Universitas Atma Jaya Makassar (3.83 GPA). I build web applications with Laravel, TypeScript, and Node.js, and handle IT support from hardware maintenance to troubleshooting.",
    "hero.ctaProjects": "View Projects",
    "hero.ctaContact": "Contact Me",
    "hero.badgeDeveloper": "Web Developer",
    "hero.badgeSupport": "IT Support",

    // Services / Capabilities
    "services.badge": "Services & Expertise",
    "services.title": "What I Work On",
    "services.learnMore": "Learn more",
    "services.webTitle": "Web Development",
    "services.webDesc": "I build front-end interfaces and backend RESTful APIs connected to relational databases using Node.js, Express, TypeScript, Laravel, PostgreSQL, and MySQL.",
    "services.supportTitle": "IT Support & Systems",
    "services.supportDesc": "On the infrastructure side, I handle OS and software deployment, hardware troubleshooting, office LAN setup, Access Point configuration, and daily user support.",
    "services.aiTitle": "AI & Deep Learning",
    "services.aiDesc": "In research, I train neural network models (ConvNeXt, Temporal Transformer, FFT, and DANN) with PyTorch and OpenCV to detect deepfake video manipulation.",

    // About Section
    "about.badge": "About Me",
    "about.name": "Kevin Tandrian",
    "about.p1": "I graduated in Computer Science from Universitas Atma Jaya Makassar with a 3.83 GPA. My day-to-day work spans Web Development (front-end and back-end) and IT Support for hardware maintenance and troubleshooting, whether working independently or with a team.",
    "about.p2": "During my undergraduate thesis, I tackled a common problem in deepfake detection: accuracy often drops when a model faces unseen datasets. To address that, I combined ConvNeXt, Temporal Transformer, Domain Adversarial Neural Networks, and Fast Fourier Transform, reaching an average AUC score of 0.9238 across datasets. Outside of research, I build web systems with PHP (Laravel), JavaScript, TypeScript, Node.js, Dart, HTML, Tailwind CSS, MySQL, Python, and PyTorch.",
    "about.p3": "I enjoy understanding how systems work and treat every bug as part of the learning process. Right now I am looking for full-time opportunities in Web Development or IT Support, based in Makassar or open to relocate.",
    "about.statGpa": "3.83",
    "about.statGpaDesc": "GPA (Scale 4.00)",
    "about.statResearch": "0.9238 AUC",
    "about.statResearchDesc": "Research Score",
    "about.statDegree": "Bachelor of CS",
    "about.statDegreeDesc": "Atma Jaya Makassar",
    "about.statStatus": "Full-Time Ready",
    "about.statStatusDesc": "Onsite / Remote Ready",

    // Projects
    "projects.badge": "Portfolio",
    "projects.title": "Featured Projects & Case Studies",
    "projects.subtitle": "Projects I have built, covering the problems they address and the technical decisions behind them.",
    "projects.viewCase": "Read Case Study",

    // Certifications
    "cert.badge": "Certifications",
    "cert.title": "Verified Certifications",
    "cert.desc": "Official technical certifications I completed from Coursera (Meta) and Dicoding Indonesia.",
    "cert.all": "All",
    "cert.web": "Web & Database",
    "cert.cloudAi": "Cloud & AI",
    "cert.tools": "Tools & Workflow",
    "cert.verify": "Verify Credential",
    "cert.issued": "Issued",

    // Experience & Education
    "exp.badge": "Work & Education",
    "exp.title": "Experience & Education",
    "exp.workTitle": "Internship Experience",
    "exp.internRole": "IT Support Intern",
    "exp.company": "PT. SuracoJaya AbadiMotor",
    "exp.period": "August 2025 – October 2025",
    "exp.internSummary": "During my IT Support internship, I handled computer hardware maintenance, OS and software deployment, and corporate LAN networking.",
    "exp.task1": "Installing and configuring operating systems and business software.",
    "exp.task2": "Troubleshooting and maintaining enterprise computer hardware.",
    "exp.task3": "Setting up office LAN networks, Access Points, and printer sharing.",
    "exp.task4": "Providing daily technical support to end-users.",
    "exp.viewCert": "View Internship Certificate",
    "exp.certModalTitle": "Internship Certificate - PT Suracojaya Abadimotor",

    // Education
    "edu.badge": "Education",
    "edu.title": "Formal Education",
    "edu.univ": "Universitas Atma Jaya Makassar",
    "edu.major": "Bachelor of Computer Science (S.Kom)",
    "edu.gpaBadge": "GPA: 3.83 / 4.00",
    "edu.gpaDesc": "Grade Point Average (GPA): 3.83 / 4.00 scale",
    "edu.thesisTitle": "Undergraduate Thesis: Deepfake Video Detection Based on Spatiotemporal Modeling Using ConvNeXt and Temporal Transformer",
    "edu.thesisDesc": "I built an early screening system for journalistic video verification by combining ConvNeXt-Small, 2D FFT, 3-Layer Transformer, 4-domain DANN, and Temperature Scaling (T = 4.2892), achieving 0.9238 AUC.",

    // Contact
    "contact.title": "Contact & Connect",
    "contact.desc": "I'm open to full-time opportunities in Web Development or IT Support, based in Makassar or open to relocate.",
    "contact.waBtn": "Chat on WhatsApp",
    "contact.emailBtn": "Send an Email",

    // Footer
    "footer.rights": "All rights reserved",
  },
};

const I18nContext = createContext<I18nContextType>({
  lang: "id",
  setLang: () => { },
  t: (key) => key,
});

function subscribeLang(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("portfolio_lang_change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("portfolio_lang_change", callback);
  };
}

function getLangSnapshot(): Language {
  const saved = localStorage.getItem("portfolio_lang");
  return saved === "en" ? "en" : "id";
}

function getLangServerSnapshot(): Language {
  return "id";
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getLangServerSnapshot
  );

  const setLang = (newLang: Language) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("portfolio_lang", newLang);
      window.dispatchEvent(new Event("portfolio_lang_change"));
    }
  };

  const t = (key: string): string => {
    const dict = translations[lang] || translations.id;
    return (dict as Record<string, string>)[key] || key;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useLanguage() {
  return useContext(I18nContext);
}
