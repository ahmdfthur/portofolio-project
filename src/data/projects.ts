import type { Project } from "../types/project";

import portfolio from "../assets/images/projects/portfolio.webp";
import yayasan from "../assets/images/projects/yayasan.webp";
import quote from "../assets/images/projects/quote-machine.webp";
import ypi from "../assets/images/projects/ypi.webp";

const projects: Project[] = [
  {
    title: "Portfolio Website",

    image: portfolio,

    description:
      "Modern portfolio website built using React, TypeScript, Tailwind CSS and Framer Motion.",

    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],

    github: "https://github.com/ahmdfthur/portofolio-project",

    demo: "#",

    featured: true,
  },

  {
    title: "Penilaian Kinerja Guru Yayasan Baitul Muslim",

    image: yayasan,

    description:
      "Website Penilaian Kinerja Guru Yayasan Baitul Muslim yang dibangun menggunakan React. Website ini dirancang untuk memudahkan proses penilaian kinerja guru dengan antarmuka yang responsif dan interaktif.",

    technologies: [
      "React",
      "API",
      "Tailwind CSS",
    ],

    github: "https://github.com/ahmdfthur/proyek-akhir-yayasan",

    demo: "#",

    featured: false,
  },

  {
    title: "Bandar Lampung Market & Health - GIS",

    image: quote,

    description:
      "Sistem Informasi Geografis (SIG) ini dirancang untuk membantu pengguna mencari informasi lokasi fasilitas umum khususnya Rumah Sakit dan Pasar yang ada di Bandar Lampung. Sistem ini memanfaatkan peta interaktif berbasis Leaflet.js",

    technologies: [
      "Laravel",
      "Leaflet.js",
      "API",
    ],

    github: "https://github.com/ahmdfthur/gis-market-health",

    demo: "#",

    featured: false,
  },

   {
    title: "Sistem Informasi Sekolah Berbasis Web",

    image: ypi,

    description:
      "Sistem Informasi Sekolah dirancang secara interaktif dan informatif, memfasilitasi akses informasi, pengumuman, layanan Sekolah, berita lokal, dan potensi sekolah seperti prestasi , galeri dokumentasi kegiatan siswa sekolah.",

    technologies: [
      "Laravel",
      "Agile",
      "API",
    ],

    github: "https://github.com/ahmdfthur/SMPYPI1",

    demo: "#",

    featured: false,
  },
];

export default projects;