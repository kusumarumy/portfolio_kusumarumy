window.SITE = {
  /* ---------------------------------------------------------------- PROFIL -- */
  profile: {
    name: "Wahyu Cahyaningrum Kusumawati",
    role: {
      id: "Full-Stack WebGIS Developer · Geospatial Engineer",
      en: "Full-Stack WebGIS Developer · Geospatial Engineer",
    },
    tagline: {
      id: "Mengembangkan solusi WebGIS end-to-end melalui integrasi data geospasial, analisis spasial, dan teknologi web modern.",
      en: "Building end-to-end WebGIS solutions through geospatial data integration, spatial analysis, and modern web technologies.",
    },

    location: {
      id: "Klaten, Jawa Tengah",
      en: "Klaten, Central Java, Indonesia",
    },
    email: "wahyucahyaningrumkusumawati@gmail.com",
    phone: "+62 858-4811-0918",
    linkedin: "https://www.linkedin.com/in/wahyu-cahyaningrum-kusumawati/",
    linktree: "https://linktr.ee/kusumarumy",
    github: "https://github.com/kusumarumy",
    photo: "assets/img/people/ningrum.jpg",
    // CV: isi url; tombol hanya tampil untuk yang terisi.
    cv: {
      en: "assets/cv/CV_Wahyu_Cahyaningrum_Kusumawati_EN.pdf",
      id: "",
    },
intro: {
      id: "Saya lulusan Teknik Geodesi Universitas Gadjah Mada dengan fokus pada pengembangan aplikasi WebGIS dan solusi geospasial. Berpengalaman membangun sistem pemetaan end-to-end, mulai dari akuisisi dan pemrosesan data geospasial, pengelolaan basis data PostgreSQL/PostGIS, hingga pengembangan dan deployment aplikasi web interaktif. Saat ini, saya mengembangkan berbagai platform WebGIS untuk kebutuhan infrastruktur, pertanahan, dan pengelolaan lanskap di Indonesia dan Timor-Leste bersama PT Total Geo Survey.",

      en: "I am a Geodetic Engineering graduate from Universitas Gadjah Mada, specializing in WebGIS development and geospatial solutions. Experienced in building end-to-end mapping systems, from geospatial data acquisition and processing to PostgreSQL/PostGIS database management, interactive web application development, and deployment. I currently develop WebGIS platforms for infrastructure, land administration, and landscape management projects in Indonesia and Timor-Leste with PT Total Geo Survey.",
    },
    education: {
      school: "Universitas Gadjah Mada",
      degree: {
        id: "Sarjana Teknik (S.T.) — Teknik Geodesi",
        en: "Bachelor of Engineering — Geodetic Engineering",
      },
      period: "2021 – 2025",
      gpa: "3.53 / 4.00",
      thesis: {
        id: "Pembuatan Sistem Informasi Aset Unit Komersialisasi Non Angkutan PT KAI di Stasiun Solo Balapan",
        en: "Development of an Asset Information System for PT KAI's Non-Transportation Commercial Unit at Solo Balapan Station",
      },
    },
    lastUpdated: "2026-11",
  },

  /* ------------------------------------------------------------ STATISTIK --- */
  /* icon: 'webgis' | 'map' | 'chart' | 'globe' (ikon SVG bawaan, tanpa CDN) */
  stats: [
    {
      value: 7,
      suffix: "",
      icon: "webgis",
      label: { id: "WebGIS untuk klien", en: "Client WebGIS apps" },
    },
    {
      value: 530,
      suffix: "+",
      icon: "map",
      label: { id: "Lembar peta tematik", en: "Thematic map sheets" },
    },
    {
      value: 20,
      suffix: "",
      icon: "chart",
      label: { id: "Dashboard analitik", en: "Analytics dashboards" },
    },
    {
      value: 2,
      suffix: "",
      icon: "globe",
      label: {
        id: "Negara: Indonesia & Timor-Leste",
        en: "Countries: Indonesia & Timor-Leste",
      },
    },
  ],

  webgis: [
/* ============================================================
1. CARAULUN–SUAI LANDSCAPE
============================================================ */
{
  id: "caraulun",
  title: "Caraulun–Suai Landscape",
  client: {
    id: "Lanskap Caraulun–Suai · Timor-Leste",
    en: "Caraulun–Suai Landscape · Timor-Leste",
  },
  via: "PT Total Geo Survey",
  year: "2026",
  cover: "assets/img/webgis/caraulun1.png",

  short: {
    id: "Platform geospasial 2D/3D untuk eksplorasi lanskap, analisis terrain berbasis DTM, manajemen dataset, dan komputasi spasial.",
    en: "An advanced geospatial platform for 2D/3D landscape exploration, DTM-based terrain analysis, dataset management, and spatial computing.",
  },

  tools: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS 4",
    "Radix UI",
    "Lucide",
    "MapLibre GL JS",
    "PMTiles",
    "Turf.js 7",
    "proj4",
    "GDAL",
    "GeoJSON",
    "Zustand 5",
    "TanStack Query 5",
    "Cloudflare R2",
    "Cloudflare Workers",
    "Vercel",
    "Git",
    "GitHub",
  ],

  summary: {
    id: "Platform Sistem Informasi Geospasial 2D/3D untuk eksplorasi dan analisis lanskap Caraulun–Suai, Timor-Leste. Mengintegrasikan visualisasi peta, katalog dataset, manajemen layer, terrain 3D, dan analisis spasial melalui arsitektur modular dengan konfigurasi data terpusat.",
    en: "A 2D/3D Geospatial Information System for exploring and analyzing the Caraulun–Suai landscape, Timor-Leste. It integrates map visualization, dataset cataloging, layer management, 3D terrain, and spatial analysis through a modular architecture with centralized data configuration.",
  },

  contribution: {
    id: "Mengembangkan platform WebGIS modular menggunakan Next.js, React, TypeScript, dan MapLibre GL JS; merancang katalog dataset dan konfigurasi layer; mengintegrasikan sumber data geospasial berbasis cloud; serta membangun modul visualisasi terrain, analisis elevasi, operasi geometri, dan eksplorasi metadata.",
    en: "Developed a modular WebGIS platform using Next.js, React, TypeScript, and MapLibre GL JS; designed dataset catalogs and layer configurations; integrated cloud-based geospatial data sources; and implemented terrain visualization, elevation analysis, geometry operations, and metadata exploration modules.",
  },

  mechanisms: [
    {
      id: "Arsitektur Data Geospasial — Mengintegrasikan sumber GeoJSON, PMTiles, dan raster melalui katalog dataset terpusat.",
      en: "Geospatial Data Architecture — Integrated GeoJSON, PMTiles, and raster sources through a centralized dataset catalog.",
    },
    {
      id: "Infrastruktur Cloud — Menggunakan Cloudflare R2 untuk penyimpanan dan distribusi aset geospasial.",
      en: "Cloud Infrastructure — Used Cloudflare R2 for geospatial asset storage and delivery.",
    },
    {
      id: "Visualisasi Geospasial — Mengimplementasikan MapLibre GL JS untuk rendering peta 2D/3D, pengelolaan layer, dan visualisasi terrain.",
      en: "Geospatial Visualization — Implemented MapLibre GL JS for 2D/3D map rendering, layer management, and terrain visualization.",
    },
    {
      id: "Analisis Terrain dan Elevasi — Mengintegrasikan DTM untuk visualisasi elevasi, kontur, hillshade, dan analisis topografi.",
      en: "Terrain & Elevation Analysis — Integrated DTM for elevation visualization, contours, hillshade, and topographic analysis.",
    },
    {
      id: "Komputasi Spasial — Memanfaatkan Turf.js dan proj4 untuk operasi geometri, analisis spasial, dan transformasi sistem koordinat.",
      en: "Spatial Computing — Leveraged Turf.js and proj4 for geometry operations, spatial analysis, and coordinate system transformations.",
    },
    {
      id: "Manajemen State dan Data — Menggunakan Zustand untuk pengelolaan state aplikasi serta TanStack Query untuk pengambilan dan sinkronisasi data asinkron.",
      en: "State & Data Management — Used Zustand for application state management and TanStack Query for asynchronous data fetching and synchronization.",
    },
    {
      id: "Arsitektur Aplikasi Modular — Membangun struktur aplikasi berbasis Next.js dan TypeScript dengan konfigurasi layer, dataset, serta antarmuka terorganisasi.",
      en: "Modular Application Design — Built a Next.js and TypeScript application structure with organized layer, dataset, and interface configurations.",
    },
  ],

  features: [
    {
      id: "Workspace map-first dengan navigasi modul dan panel kontekstual.",
      en: "Map-first workspace with module navigation and contextual panels.",
    },
    {
      id: "Katalog dataset dengan informasi ketersediaan, status pemrosesan, dan metadata.",
      en: "Dataset catalog with availability, processing status, and metadata.",
    },
    {
      id: "Manajemen visibilitas dan konfigurasi layer secara terpusat.",
      en: "Centralized layer visibility and configuration management.",
    },
    {
      id: "Galeri basemap dan pengaturan tampilan peta.",
      en: "Basemap gallery and map display settings.",
    },
    {
      id: "Visualisasi terrain 3D, kontur, hillshade, dan elevasi berbasis DTM.",
      en: "3D terrain, contour, hillshade, and DTM-based elevation visualization.",
    },
    {
      id: "Analisis topografi meliputi slope, aspect, terrain ruggedness, dan klasifikasi landform.",
      en: "Topographic analysis including slope, aspect, terrain ruggedness, and landform classification.",
    },
    {
      id: "Profil elevasi melintang dan memanjang untuk inspeksi karakteristik saluran irigasi.",
      en: "Cross-sectional and longitudinal elevation profiles for irrigation channel inspection.",
    },
    {
      id: "Identifikasi fitur geospasial dan inspeksi atribut data.",
      en: "Geospatial feature identification and attribute inspection.",
    },
    {
      id: "Operasi geometri dan analisis spasial berbasis vektor, termasuk buffer dan proximity.",
      en: "Vector-based geometry operations and spatial analysis, including buffer and proximity.",
    },
    {
      id: "Transformasi koordinat dan dukungan sistem referensi spasial.",
      en: "Coordinate transformation and spatial reference system support.",
    },
    {
      id: "Metadata Explorer untuk menelusuri sumber, CRS, resolusi, metode, dan kualitas dataset.",
      en: "Metadata Explorer for exploring dataset sources, CRS, resolution, methods, and quality.",
    },
    {
      id: "Antarmuka multibahasa Indonesia, Inggris, dan Portugis.",
      en: "Interface support for Indonesian, English, and Portuguese.",
    },
  ],

  architecture: {
    id: "GeoJSON / PMTiles / Raster → Cloudflare R2 → Next.js 16 + TypeScript → MapLibre GL JS → WebGIS 2D/3D. Zustand mengelola state aplikasi, TanStack Query menangani pengambilan data asinkron, sedangkan Turf.js dan proj4 mendukung komputasi spasial.",
    en: "GeoJSON / PMTiles / Raster → Cloudflare R2 → Next.js 16 + TypeScript → MapLibre GL JS → 2D/3D WebGIS. Zustand manages application state, TanStack Query handles asynchronous data fetching, while Turf.js and proj4 support spatial computing.",
  },

  evidence: [
    {
      kind: "image",
      src: "assets/img/webgis/caraulun2.png",
      label: {
        id: "Workspace WebGIS dan Katalog Layer",
        en: "WebGIS Workspace & Layer Catalog",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/caraulun3.png",
      label: {
        id: "Galeri Basemap dan Pengaturan Tampilan Peta",
        en: "Basemap Gallery & Map Display Settings",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/caraulun4.png",
      label: {
        id: "Analisis Kemiringan dan Profil Elevasi Berbasis DTM 3D",
        en: "DTM-Based Slope Analysis & Elevation Profiling",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/caraulun5.png",
      label: {
        id: "Analisis Arah Lereng Berbasis DTM 3D",
        en: "DTM-Based Aspect Analysis",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/caraulun6.png",
      label: {
        id: "Visualisasi Kontur Interaktif dan Informasi Elevasi",
        en: "Interactive Contour & Elevation Visualization",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/caraulun7.png",
      label: {
        id: "Analisis Terrain Ruggedness Berbasis DTM 3D",
        en: "DTM-Based Terrain Ruggedness Analysis",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/caraulun8.png",
      label: {
        id: "Klasifikasi Landform Berbasis DTM 3D",
        en: "DTM-Based Landform Classification",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/caraulun9.png",
      label: {
        id: "Analisis Profil Memanjang dan Melintang Saluran Irigasi",
        en: "Irrigation Channel Longitudinal & Cross-sectional Profiling",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/caraulun10.png",
      label: {
        id: "Visualisasi Terrain Menggunakan Hillshade",
        en: "Terrain Visualization with Hillshade",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/caraulun11.png",
      label: {
        id: "Identifikasi Fitur dan Inspeksi Atribut Geospasial",
        en: "Geospatial Feature Identification & Attribute Inspection",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/caraulun12.png",
      label: {
        id: "Analisis Buffer dan Operasi Geometri Vektor",
        en: "Buffer Analysis & Vector Geometry Operations",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/caraulun13.png",
      label: {
        id: "Analisis Proximity dan Interaksi Layer Vektor",
        en: "Proximity Analysis & Vector Layer Interaction",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/caraulun14.png",
      label: {
        id: "Metadata Explorer dan Informasi Dataset",
        en: "Metadata Explorer & Dataset Information",
      },
    },
  ],
},

/* ============================================================
2. AINARO–BELULIK GEOLANDSCAPE
============================================================ */
{
  id: "ainaro",
  title: "Ainaro–Belulik GeoLandscape",

  client: {
    id: "Lanskap Pertanian Ainaro–Belulik · Timor-Leste",
    en: "Ainaro–Belulik Agricultural Landscape · Timor-Leste",
  },

  via: "PT Total Geo Survey",
  year: "2026",
  cover: "assets/img/webgis/ainaro-belulik6.png",

  short: {
    id: "WebGIS 3D untuk visualisasi terrain, orthophoto, hidrologi, dan infrastruktur pertanian.",
    en: "Advanced 3D WebGIS for visualizing terrain, orthophotos, hydrology, and agricultural infrastructure.",
  },

  tools: [
    "Next.js",
    "React",
    "TypeScript",
    "MapLibre GL JS",
    "Zustand",
    "Turf.js",
    "proj4",
    "GDAL",
    "Cloudflare R2",
    "Cloudflare Workers",
    "Vercel",
  ],

  summary: {
    id: "Platform WebGIS interaktif untuk eksplorasi dan analisis lanskap Ainaro–Belulik, Timor-Leste, melalui integrasi data raster, vektor, dan terrain 3D.",
    en: "An interactive WebGIS platform for exploring and analyzing the Ainaro–Belulik landscape, Timor-Leste, through integrated raster, vector, and 3D terrain data.",
  },

  contribution: {
    id: "Mengembangkan aplikasi WebGIS full-stack, mengintegrasikan dan memproses data geospasial, membangun infrastruktur distribusi data berbasis cloud, serta mengimplementasikan analisis dan interaksi spasial.",
    en: "Developed the full-stack WebGIS, integrated and processed geospatial data, established cloud-based data delivery infrastructure, and implemented spatial analysis and interaction tools.",
  },

  mechanisms: [
    {
      id: "Rekayasa Data Geospasial — Pemrosesan SHP dan GeoTIFF, transformasi koordinat, serta pembuatan XYZ Tiles menggunakan GDAL.",
      en: "Geospatial Data Engineering — Processed SHP and GeoTIFF data, transformed coordinates, and generated XYZ tiles using GDAL.",
    },
    {
      id: "Infrastruktur Cloud — Penyimpanan dan distribusi data raster serta vektor melalui Cloudflare R2 dan Workers.",
      en: "Cloud Infrastructure — Stored and delivered raster and vector data through Cloudflare R2 and Workers.",
    },
    {
      id: "Visualisasi Geospasial — Integrasi orthophoto, DTM, kontur, dan layer tematik dalam lingkungan pemetaan interaktif berbasis MapLibre GL JS.",
      en: "Geospatial Visualization — Integrated orthophotos, DTM, contours, and thematic layers into an interactive mapping environment powered by MapLibre GL JS.",
    },
    {
      id: "Komputasi Spasial — Transformasi sistem koordinat, operasi geometri, pengukuran spasial, dan analisis profil elevasi.",
      en: "Spatial Computing — Implemented coordinate system transformations, geometry operations, spatial measurements, and elevation profile analysis.",
    },
  ],

  features: [
    {
      id: "Visualisasi Terrain 3D — Representasi topografi berbasis DTM 3 meter dan orthophoto.",
      en: "3D Terrain Visualization — Topographic representation using a 3-meter DTM and orthophoto.",
    },
    {
      id: "Pengukuran Spasial — Analisis jarak, luas, dimensi geometri, dan Oriented Minimum Bounding Rectangle.",
      en: "Spatial Measurement — Distance, area, geometric dimensions, and Oriented Minimum Bounding Rectangle analysis.",
    },
    {
      id: "Profil Elevasi — Analisis penampang melintang dan memanjang saluran irigasi.",
      en: "Elevation Profiling — Cross-sectional and longitudinal analysis of irrigation channels.",
    },
    {
      id: "Identifikasi Fitur — Identifikasi objek dan inspeksi informasi atribut pada layer geospasial.",
      en: "Feature Identification — Geospatial feature identification and attribute inspection.",
    },
    {
      id: "Antarmuka Multibahasa — Dukungan Bahasa Indonesia, Inggris, dan Portugis.",
      en: "Multilingual Interface — Support for Indonesian, English, and Portuguese.",
    },
  ],

  architecture: {
    id: "SHP / GeoTIFF → Pemrosesan GDAL → XYZ Tiles → Cloudflare R2 / Workers → Next.js / TypeScript → MapLibre GL JS → Vercel.",
    en: "SHP / GeoTIFF → GDAL Processing → XYZ Tiles → Cloudflare R2 / Workers → Next.js / TypeScript → MapLibre GL JS → Vercel.",
  },

  evidence: [
    {
      kind: "image",
      src: "assets/img/webgis/ainaro-belulik1.png",
      label: {
        id: "Halaman Utama Platform GeoLandscape",
        en: "GeoLandscape Platform Landing Page",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/ainaro-belulik2.png",
      label: {
        id: "Dasbor Geospasial Interaktif",
        en: "Interactive Geospatial Dashboard",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/ainaro-belulik3.png",
      label: {
        id: "Analisis Profil Elevasi Melintang dan Memanjang",
        en: "Cross-sectional & Longitudinal Elevation Profiling",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/ainaro-belulik4.png",
      label: {
        id: "Manajemen Layer dan Perangkat Analisis Peta",
        en: "Geospatial Layer Management & Map Tools",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/ainaro-belulik5.png",
      label: {
        id: "Identifikasi Fitur dan Inspeksi Atribut Geospasial",
        en: "Geospatial Feature Identification & Attribute Inspection",
      },
    },
  ],
},

/* ============================================================
3. DPPT BOJONEGORO
============================================================ */
{
  id: "dppt",
  title: "DPPT Bojonegoro",

  client: {
    id: "Dinas Pekerjaan Umum Bina Marga dan Penataan Ruang Kabupaten Bojonegoro",
    en: "Bojonegoro Regency Public Works Agency",
  },

  via: "PT Total Geo Survey",
  year: "2026",
  cover: "assets/img/webgis/dppt1.png",

  short: {
    id: "Cadastral WebGIS untuk inventarisasi, pengelolaan, dan verifikasi 672 bidang tanah pada trase Jalan Lingkar Selatan.",
    en: "Cadastral WebGIS for the inventory, management, and verification of 672 land parcels along the Southern Ring Road.",
  },

  tools: [
    "Next.js 15",
    "React",
    "TypeScript",
    "MapLibre GL JS",
    "PostgreSQL",
    "PostGIS",
    "Supabase",
    "Auth.js v5",
    "Zod",
    "Cloudflare R2",
    "GDAL",
    "Vercel",
  ],

  summary: {
    id: "Sistem informasi pertanahan berbasis WebGIS untuk pengelolaan 672 bidang terdampak rencana Jalan Lingkar Selatan Bojonegoro sepanjang ±19 km. Mengintegrasikan data kadaster, administrasi, survei, orthophoto, dan elevasi dalam satu platform geospasial.",
    en: "A WebGIS-based land information system for managing 672 parcels affected by the planned ±19 km Bojonegoro Southern Ring Road. The platform integrates cadastral, administrative, survey, orthophoto, and elevation data within a unified geospatial environment.",
  },

  contribution: {
    id: "Mengembangkan Cadastral WebGIS full-stack; mengintegrasikan PostgreSQL/PostGIS; membangun visualisasi dan pengelolaan bidang tanah; memproses data raster; serta menerapkan RBAC dengan empat peran dan otorisasi CRUD di backend.",
    en: "Developed the full-stack Cadastral WebGIS; integrated PostgreSQL/PostGIS; implemented land parcel visualization and management; processed geospatial raster data; and established RBAC with four user roles and backend-enforced CRUD authorization.",
  },

  mechanisms: [
    {
      id: "Manajemen Data Kadaster — Pengolahan data SHP, geometri bidang, dan atribut pertanahan dalam sistem koordinat UTM Zona 49S.",
      en: "Cadastral Data Management — Processed SHP data, parcel geometries, and land attributes using UTM Zone 49S.",
    },
    {
      id: "Rekayasa Basis Data Spasial — Integrasi PostgreSQL dan PostGIS melalui Supabase untuk pengelolaan data spasial dan atribut.",
      en: "Spatial Database Engineering — Integrated PostgreSQL and PostGIS through Supabase for spatial and attribute data management.",
    },
    {
      id: "Rekayasa Aplikasi Full-Stack — Pengembangan aplikasi Next.js, API backend, validasi data menggunakan Zod, serta integrasi autentikasi Auth.js v5.",
      en: "Full-Stack Application Engineering — Developed the Next.js application and backend APIs, implemented data validation with Zod, and integrated Auth.js v5 authentication.",
    },
    {
      id: "Role-Based Access Control (RBAC) — Implementasi empat peran pengguna: Pengembang, Pendata, Pelihat, dan Supervisor dengan hak akses berbeda untuk operasi tambah, edit, hapus, dan melihat data.",
      en: "Role-Based Access Control (RBAC) — Implemented four user roles: Developer, Data Enumerator, Viewer, and Supervisor, with distinct permissions for creating, editing, deleting, and viewing records.",
    },
    {
      id: "Otorisasi Backend dan Tata Kelola Data — Pemeriksaan hak akses pada backend dan operasi database untuk membatasi tindakan berdasarkan peran pengguna.",
      en: "Backend Authorization & Data Governance — Enforced permission checks across backend operations and database interactions to restrict actions by user role.",
    },
    {
      id: "Rekayasa Data Raster — Pemrosesan orthophoto ECW dan DTM menggunakan GDAL menjadi XYZ tiles multi-zoom.",
      en: "Raster Data Engineering — Processed ECW orthophotos and DTM into multi-zoom XYZ tiles using GDAL.",
    },
    {
      id: "Visualisasi Geospasial — Integrasi data bidang, orthophoto, DTM, dan layer pendukung menggunakan MapLibre GL JS.",
      en: "Geospatial Visualization — Integrated parcel data, orthophotos, DTM, and supporting layers using MapLibre GL JS.",
    },
  ],

  features: [
    {
      id: "Inventarisasi Bidang Tanah — Inventarisasi dan visualisasi 672 bidang tanah pada trase ±19 km.",
      en: "Parcel Inventory — Inventory and visualization of 672 land parcels along the ±19 km alignment.",
    },
    {
      id: "Manajemen Informasi Pertanahan — Pengelolaan atribut pertanahan, data survei, verifikasi, dan dokumen pendukung.",
      en: "Land Information Management — Management of land attributes, survey records, verification, and supporting documents.",
    },
    {
      id: "Basis Data Spasial — Pengelolaan geometri dan atribut berbasis PostgreSQL dan PostGIS.",
      en: "Spatial Database — Geometry and attribute management powered by PostgreSQL and PostGIS.",
    },
    {
      id: "Visualisasi Raster — Visualisasi orthophoto, DTM, dan layer geospasial pendukung.",
      en: "Raster Visualization — Visualization of orthophotos, DTM, and supporting geospatial layers.",
    },
    {
      id: "Distribusi Tile Multi-Zoom — Distribusi raster XYZ tiles melalui Cloudflare R2.",
      en: "Multi-Zoom Tile Delivery — Delivery of raster XYZ tiles through Cloudflare R2.",
    },
    {
      id: "Kontrol Akses Berbasis Peran — Empat peran pengguna dengan hak akses berbeda: Pengembang, Pendata, Pelihat, dan Supervisor.",
      en: "Role-Based Access Control — Four user roles with distinct permissions: Developer, Data Enumerator, Viewer, and Supervisor.",
    },
    {
      id: "Otorisasi CRUD — Pembatasan operasi tambah, edit, hapus, dan melihat data berdasarkan peran serta kewenangan pengguna.",
      en: "CRUD Authorization — Role-based restrictions on creating, editing, deleting, and viewing records.",
    },
    {
      id: "Validasi Hak Akses Backend — Pemeriksaan otorisasi pada backend untuk memastikan operasi data mengikuti hak akses pengguna.",
      en: "Backend Permission Enforcement — Backend authorization checks to ensure data operations comply with user permissions.",
    },
    {
      id: "Manajemen Pengguna — Pengelolaan akun, peran, dan hak akses pengguna dalam sistem.",
      en: "User Management — Management of user accounts, roles, and system permissions.",
    },
  ],

  architecture: {
    id: "SHP → PostgreSQL / PostGIS (Supabase) → Next.js API → RBAC & Otorisasi Backend → Operasi CRUD → MapLibre GL JS. Auth.js v5 mengelola autentikasi pengguna. ECW / DTM → GDAL → XYZ Tiles → Cloudflare R2 → WebGIS → Vercel.",
    en: "SHP → PostgreSQL / PostGIS (Supabase) → Next.js API → RBAC & Backend Authorization → CRUD Operations → MapLibre GL JS. Auth.js v5 handles user authentication. ECW / DTM → GDAL → XYZ Tiles → Cloudflare R2 → WebGIS → Vercel.",
  },

  links: [],

  evidence: [
    {
      kind: "image",
      src: "assets/img/webgis/dppt2.png",
      label: {
        id: "Dasbor Cadastral WebGIS",
        en: "Cadastral WebGIS Dashboard",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/dppt3.png",
      label: {
        id: "Manajemen Layer dan Visualisasi Geospasial",
        en: "Layer Management & Geospatial Visualization",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/dppt4.png",
      label: {
        id: "Pencarian dan Filter Data Bidang Tanah",
        en: "Land Parcel Search & Filtering",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/dppt5.png",
      label: {
        id: "Analisis Kepemilikan dan Verifikasi Bidang",
        en: "Land Ownership Analysis & Parcel Verification",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/dppt6.png",
      label: {
        id: "Inspeksi Atribut dan Informasi Pertanahan",
        en: "Land Information & Attribute Inspection",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/dppt7.png",
      label: {
        id: "Manajemen Pengguna dan Kontrol Akses",
        en: "User Management & Access Control",
      },
    },
  ],
},

    /* ============================================================
     4. LINTAS
     ============================================================ */
    {
      id: "lintas",
      title: "LINTAS",
      client: {
        id: "DPUPKP Kota Yogyakarta",
        en: "DPUPKP, Yogyakarta City",
      },
      via: "PT Total Geo Survey",
      year: "2025–2026",
      cover: "assets/img/dashboard/lintas.webp",

      short: {
        id: "Modernisasi WebGIS aset jembatan dengan migrasi Next.js dan visualisasi enam model jembatan 3D CesiumJS.",
        en: "Bridge asset WebGIS modernization with Next.js migration and six CesiumJS 3D bridge models.",
      },

      tools: [
        "Next.js 15",
        "React",
        "TypeScript",
        "CesiumJS",
        "Jose",
        "bcryptjs",
        "Bootstrap",
        "AOS",
        "Vercel",
      ],

      summary: {
        id: "Layanan Informasi Jembatan Kota Yogyakarta merupakan sistem informasi geospasial untuk menyajikan data dan visualisasi aset jembatan. Sistem dimodernisasi dari aplikasi PHP/XAMPP menjadi aplikasi Next.js berbasis TypeScript, dengan mempertahankan integrasi CesiumJS untuk menampilkan enam model jembatan 3D dan informasi aset dalam lingkungan visualisasi geospasial.",
        en: "Layanan Informasi Jembatan Kota Yogyakarta is a geospatial information system for presenting bridge asset data and visualization. The system was modernized from a PHP/XAMPP application into a TypeScript-based Next.js application while retaining CesiumJS integration to display six 3D bridge models and asset information in a geospatial visualization environment.",
      },

      contribution: {
        id: "Memigrasikan aplikasi lama ke Next.js dan TypeScript; mempertahankan dan mengintegrasikan visualisasi enam model jembatan 3D menggunakan CesiumJS; serta mengembangkan autentikasi dan pengelolaan sesi pengguna.",
        en: "Migrated the legacy application to Next.js and TypeScript; retained and integrated six 3D bridge models using CesiumJS; and developed user authentication and session management.",
      },

      mechanisms: [
        {
          id: "Memodernisasi struktur aplikasi dari PHP/XAMPP ke arsitektur Next.js dan TypeScript.",
          en: "Modernized the application structure from PHP/XAMPP to a Next.js and TypeScript architecture.",
        },
        {
          id: "Mengintegrasikan CesiumJS untuk visualisasi geospasial 3D dan pemuatan model jembatan.",
          en: "Integrated CesiumJS for 3D geospatial visualization and bridge model loading.",
        },
        {
          id: "Menyiapkan aset runtime Cesium agar dapat diakses pada lingkungan deployment Next.js.",
          en: "Prepared Cesium runtime assets for access in the Next.js deployment environment.",
        },
        {
          id: "Menggunakan Jose untuk verifikasi token sesi dan autentikasi berbasis cookie.",
          en: "Used Jose for session token verification and cookie-based authentication.",
        },
        {
          id: "Menggunakan bcryptjs untuk hashing dan verifikasi kata sandi.",
          en: "Used bcryptjs for password hashing and verification.",
        },
        {
          id: "Melakukan deployment aplikasi melalui Vercel.",
          en: "Deployed the application through Vercel.",
        },
      ],

      features: [
        {
          id: "Visualisasi enam model jembatan dalam lingkungan 3D CesiumJS.",
          en: "Visualization of six bridge models in a CesiumJS 3D environment.",
        },
        {
          id: "Integrasi informasi aset jembatan dengan visualisasi geospasial.",
          en: "Integration of bridge asset information with geospatial visualization.",
        },
        {
          id: "Modernisasi aplikasi dari PHP/XAMPP ke Next.js dan TypeScript.",
          en: "Application modernization from PHP/XAMPP to Next.js and TypeScript.",
        },
        {
          id: "Autentikasi pengguna dan pengelolaan sesi berbasis token.",
          en: "User authentication and token-based session management.",
        },
        {
          id: "Deployment aplikasi berbasis web melalui Vercel.",
          en: "Web application deployment through Vercel.",
        },
      ],

      architecture: {
        id: "Aplikasi PHP/XAMPP → Next.js + TypeScript → Jose / bcryptjs (autentikasi) → CesiumJS (visualisasi 3D) → Vercel.",
        en: "PHP/XAMPP application → Next.js + TypeScript → Jose / bcryptjs (authentication) → CesiumJS (3D visualization) → Vercel.",
      },

      links: [],
      evidence: [
        {
          kind: "image",
          src: "assets/img/dashboard/lintas.webp",
          label: {
            id: "Visualisasi aset jembatan LINTAS",
            en: "LINTAS bridge asset visualization",
          },
        },
      ],
    },


/* ============================================================
5. SITIJO
============================================================ */
{
  id: "sitijo",
  title: "SITIJO",

  client: {
    id: "DPUPKP Kota Yogyakarta",
    en: "DPUPKP, Yogyakarta City",
  },

  via: "PT Total Geo Survey",
  year: "2025",
  cover: "assets/img/webgis/sitijo1.png",

  short: {
    id: "Full-Stack WebGIS untuk integrasi 11 layer tematik infrastruktur perkotaan, manajemen data, dan kontrol akses berbasis unit kerja.",
    en: "A Full-Stack WebGIS integrating 11 thematic urban infrastructure layers, data management, and unit-based access control.",
  },

  tools: [
    // Frontend & Application Development
    "Next.js 15",
    "React 19",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "CSS3",

    // Geospatial Mapping
    "Leaflet JS 1.9.4",
    "React Leaflet 5",
    "GeoJSON",

    // Backend & Database
    "Node.js / Next.js API",
    "Supabase",
    "PostgreSQL",
    "PostGIS",

    // Authentication & Access Control
    "RBAC",
    "bcryptjs",

    // Data Visualization & Processing
    "Chart.js",
    "@mapbox/shp-write",
    "JSZip",

    // UI & Deployment
    "Lucide React",
    "Vercel",
    "Git",
    "GitHub",
  ],

  summary: {
    id: "Sistem Informasi Infrastruktur Kota Yogyakarta (SITIJO) merupakan platform Full-Stack WebGIS internal DPUPKP untuk integrasi, visualisasi, dan pengelolaan data infrastruktur perkotaan melalui 11 layer tematik. Sistem mengintegrasikan peta interaktif, basis data PostgreSQL/PostGIS, manajemen data berbasis CRUD, serta Role-Based dan Unit-Based Access Control. Setiap bidang memiliki kewenangan pengelolaan data sesuai lingkup tugasnya, sehingga mendukung koordinasi dan tata kelola informasi infrastruktur secara terstruktur.",

    en: "Sistem Informasi Infrastruktur Kota Yogyakarta (SITIJO) is an internal Full-Stack WebGIS platform for DPUPKP, designed to integrate, visualize, and manage urban infrastructure data through 11 thematic layers. The system combines interactive mapping, a PostgreSQL/PostGIS database, CRUD-based data management, and Role-Based and Unit-Based Access Control. Each department is granted data management permissions within its designated scope, supporting structured coordination and infrastructure information governance.",
  },

  contribution: {
    id: "Mengembangkan aplikasi Full-Stack WebGIS; membangun antarmuka peta interaktif; mengintegrasikan frontend, backend, dan basis data PostgreSQL/PostGIS; mengimplementasikan manajemen data CRUD; serta mengembangkan sistem RBAC berbasis unit kerja untuk mengatur autentikasi, otorisasi, dan pembatasan operasi data antarbidang.",

    en: "Developed a Full-Stack WebGIS application; built interactive mapping interfaces; integrated frontend, backend, and PostgreSQL/PostGIS database services; implemented CRUD data management; and developed unit-based RBAC to manage authentication, authorization, and cross-department data operation restrictions.",
  },

  mechanisms: [
    {
      id: "Geospatial Data Integration — Integrasi 11 layer tematik infrastruktur yang mencakup jaringan jalan, bangunan, halte, drainase, fiber optik, air limbah, listrik, dan air bersih.",

      en: "Geospatial Data Integration — Integration of 11 thematic infrastructure layers covering roads, buildings, bus shelters, drainage, fiber optics, wastewater, electricity, and clean water networks.",
    },
    {
      id: "Full-Stack Application Engineering — Pengembangan aplikasi menggunakan Next.js, React, dan TypeScript dengan integrasi layanan frontend dan backend.",

      en: "Full-Stack Application Engineering — Application development using Next.js, React, and TypeScript with integrated frontend and backend services.",
    },
    {
      id: "Spatial Database Engineering — Integrasi PostgreSQL dan PostGIS melalui Supabase untuk penyimpanan, pengambilan, dan pengelolaan data infrastruktur spasial maupun atribut.",

      en: "Spatial Database Engineering — PostgreSQL and PostGIS integration through Supabase for storing, retrieving, and managing spatial infrastructure and attribute data.",
    },
    {
      id: "Role-Based Access Control (RBAC) — Pengaturan hak akses administrator dan pengguna berdasarkan peran, bidang kerja, serta lingkup tanggung jawab masing-masing.",

      en: "Role-Based Access Control (RBAC) — Permission management for administrators and users based on their roles, departments, and respective areas of responsibility.",
    },
    {
      id: "Unit-Based Data Authorization — Pembatasan operasi tambah, edit, dan hapus data berdasarkan kepemilikan atau kewenangan unit kerja, sehingga setiap bidang hanya dapat mengelola data sesuai lingkupnya.",

      en: "Unit-Based Data Authorization — Restrictions on creating, editing, and deleting records based on departmental ownership and permissions, ensuring each department manages only its designated data.",
    },
    {
      id: "CRUD & Backend Integration — Implementasi operasi Create, Read, Update, dan Delete melalui layanan backend Next.js API yang terhubung dengan basis data PostgreSQL/PostGIS.",

      en: "CRUD & Backend Integration — Implementation of Create, Read, Update, and Delete operations through Next.js API backend services connected to the PostgreSQL/PostGIS database.",
    },
    {
      id: "Authentication & Session Management — Implementasi autentikasi pengguna, pengelolaan kredensial, dan validasi akses menggunakan bcryptjs serta mekanisme otorisasi aplikasi.",

      en: "Authentication & Session Management — Implementation of user authentication, credential management, and access validation using bcryptjs and application authorization mechanisms.",
    },
    {
      id: "Geospatial Visualization & Export — Visualisasi layer infrastruktur menggunakan Leaflet serta dukungan pemrosesan dan ekspor data geospasial.",

      en: "Geospatial Visualization & Export — Infrastructure layer visualization using Leaflet, with geospatial data processing and export support.",
    },
  ],

  features: [
    {
      id: "Visualisasi 11 layer tematik informasi infrastruktur perkotaan.",

      en: "Visualization of 11 thematic urban infrastructure information layers.",
    },
    {
      id: "Peta interaktif dengan pengelolaan layer dan penelusuran atribut infrastruktur.",

      en: "Interactive mapping with infrastructure layer management and attribute exploration.",
    },
    {
      id: "Autentikasi pengguna dengan hak akses berdasarkan peran dan bidang kerja.",

      en: "User authentication with role-based and department-based access permissions.",
    },
    {
      id: "Administrator dengan kewenangan pengelolaan sistem dan data lintas bidang.",

      en: "Administrator access for system management and cross-department data administration.",
    },
    {
      id: "Pembatasan akses data bagi pengguna bidang sesuai unit kerja masing-masing.",

      en: "Department-specific data access restrictions for users based on their assigned units.",
    },
    {
      id: "Manajemen data CRUD untuk penambahan, pembaruan, dan penghapusan informasi infrastruktur.",

      en: "CRUD data management for creating, updating, and deleting infrastructure information.",
    },
    {
      id: "Integrasi frontend, backend, dan basis data PostgreSQL/PostGIS untuk pengelolaan data terpusat.",

      en: "Frontend, backend, and PostgreSQL/PostGIS database integration for centralized data management.",
    },
    {
      id: "Fitur pencarian data infrastruktur berdasarkan informasi dan atribut terkait.",

      en: "Infrastructure data search based on related information and attributes.",
    },
    {
      id: "Unduh data infrastruktur dengan dukungan format data geospasial.",

      en: "Infrastructure data downloads with geospatial data format support.",
    },
    {
      id: "Panduan penggunaan aplikasi untuk mendukung operasional pengguna.",

      en: "Application user guide to support day-to-day operations.",
    },
  ],

  architecture: {
    id: "Data Infrastruktur → Next.js / React / TypeScript → Authentication & RBAC → Next.js API → Unit-Based Authorization → PostgreSQL / PostGIS (Supabase) → Leaflet JS → WebGIS. Operasi CRUD dan pengelolaan data mengikuti hak akses serta lingkup unit kerja pengguna.",

    en: "Infrastructure Data → Next.js / React / TypeScript → Authentication & RBAC → Next.js API → Unit-Based Authorization → PostgreSQL / PostGIS (Supabase) → Leaflet JS → WebGIS. CRUD operations and data management follow user permissions and departmental data scopes.",
  },

  links: [],

  evidence: [
    {
      kind: "image",
      src: "assets/img/webgis/sitijo2.png",
      label: {
        id: "Tampilan Peta dan Integrasi Data Infrastruktur",
        en: "Infrastructure Map & Data Integration",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/sitijo3.png",
      label: {
        id: "Kontak dan Informasi DPUPKP Kota Yogyakarta",
        en: "DPUPKP Yogyakarta City Contact & Information",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/sitijo4.png",
      label: {
        id: "Halaman Sign In dan Autentikasi Pengguna",
        en: "User Sign-In & Authentication",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/sitijo5.png",
      label: {
        id: "Katalog Jenis Data Infrastruktur",
        en: "Infrastructure Data Catalog",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/sitijo6.png",
      label: {
        id: "Ketersediaan Data Berdasarkan Kelas dan Subkelas",
        en: "Data Availability by Class & Subclass",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/sitijo7.png",
      label: {
        id: "Peta Infrastruktur dengan 11 Layer Tematik",
        en: "Infrastructure Map with 11 Thematic Layers",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/sitijo8.png",
      label: {
        id: "Pencarian Jalan dan Informasi Atribut Infrastruktur",
        en: "Road Search & Infrastructure Attribute Information",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/sitijo9.png",
      label: {
        id: "Pembaruan dan Penghapusan Data Infrastruktur",
        en: "Infrastructure Data Update & Deletion",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/sitijo10.png",
      label: {
        id: "Formulir Penambahan Data Infrastruktur",
        en: "Infrastructure Data Entry Form",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/sitijo11.png",
      label: {
        id: "Unduh Data Infrastruktur dan Pilihan Format File",
        en: "Infrastructure Data Download & File Format Options",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/sitijo12.png",
      label: {
        id: "Panduan Penggunaan WebGIS SITIJO",
        en: "SITIJO WebGIS User Guide",
      },
    },
  ],
},

/* ============================================================
6. SIBANGJO
============================================================ */
{
  id: "sibangjo",
  title: "SIBANGJO",

  client: {
    id: "Dinas Pekerjaan Umum Perumahan dan Kawasan Permukiman (DPUPKP) Kota Yogyakarta",
    en: "Department of Public Works, Housing and Settlement Areas of Yogyakarta City (DPUPKP)",
  },

  via: "PT Total Geo Survey",
  year: "2026",
  cover: "assets/img/webgis/sibangjo1.png",

  short: {
    id: "WebGIS informasi bangunan perkotaan untuk pemetaan, eksplorasi atribut, analisis tematik, dan statistik bangunan.",
    en: "Urban Building Information & Spatial Analytics WebGIS for mapping, attribute exploration, thematic analysis, and urban building statistics.",
  },

  tools: [
    "Leaflet JS 1.9.4",
    "JavaScript",
    "Chart.js 4.4.1",
    "GeoJSON",
    "HTML5",
    "CSS3",
    "GitHub",
    "Vercel",
  ],

  summary: {
    id: "Sistem Informasi Bangunan Jogja (SIBANGJO) merupakan platform WebGIS untuk pemetaan dan analisis informasi bangunan di Kota Yogyakarta. Aplikasi mengintegrasikan data spasial dan atribut melalui pencarian multi-kriteria, filter dinamis, simbologi tematik, serta dasbor statistik untuk menganalisis fungsi bangunan, tren penerbitan Persetujuan Bangunan Gedung (PBG), distribusi administratif, dan luas tutupan atap.",
    en: "Sistem Informasi Bangunan Jogja (SIBANGJO) is a WebGIS platform for mapping and analyzing building information across Yogyakarta City. It integrates spatial and attribute data through multi-criteria search, dynamic filtering, thematic symbology, and statistical dashboards to analyze building functions, Building Approval (PBG) issuance trends, administrative distribution, and roof coverage areas.",
  },

  contribution: {
    id: "Mengembangkan dan menyempurnakan platform WebGIS; mengintegrasikan data bangunan GeoJSON; menerapkan pencarian dan filter multi-atribut; serta membangun simbologi tematik dan visualisasi statistik interaktif untuk analisis karakteristik bangunan perkotaan.",
    en: "Developed and enhanced the WebGIS platform; integrated GeoJSON building data; implemented multi-attribute search and filtering; and built thematic symbology and interactive statistical visualizations for urban building analysis.",
  },

  mechanisms: [
    {
      id: "Integrasi Data Spasial — Mengintegrasikan data bangunan GeoJSON beserta batas administrasi dan jaringan jalan sebagai sumber informasi geospasial.",
      en: "Spatial Data Integration — Integrated GeoJSON building data with administrative boundaries and road networks as geospatial information sources.",
    },
    {
      id: "Visualisasi Geospasial — Menggunakan Leaflet JS untuk rendering peta, pengelolaan layer, multi-basemap, dan interaksi objek bangunan.",
      en: "Geospatial Visualization — Used Leaflet JS for map rendering, layer management, multi-basemap support, and building feature interaction.",
    },
    {
      id: "Pencarian dan Pemrosesan Atribut — Mengembangkan pencarian berdasarkan kemantren, kelurahan, koordinat, ID, dan alamat serta filter berdasarkan beberapa atribut bangunan.",
      en: "Attribute Search & Processing — Developed searches by administrative area, coordinates, building ID, and address, alongside multi-attribute building filters.",
    },
    {
      id: "Simbologi Tematik — Menerapkan klasifikasi visual bangunan berdasarkan fungsi dan status izin untuk mendukung interpretasi spasial.",
      en: "Thematic Symbology — Applied visual classifications based on building function and permit status to support spatial interpretation.",
    },
    {
      id: "Visualisasi Statistik — Menggunakan Chart.js untuk menyajikan KPI, distribusi bangunan, komposisi fungsi, dan tren penerbitan PBG.",
      en: "Statistical Visualization — Used Chart.js to present KPIs, building distribution, functional composition, and PBG issuance trends.",
    },
    {
      id: "Analisis Data — Mengembangkan perhitungan dan rekapitulasi statistik berdasarkan distribusi administratif, karakteristik bangunan, dan filter aktif.",
      en: "Data Analytics — Developed statistical calculations and summaries based on administrative distribution, building characteristics, and active filters.",
    },
    {
      id: "Antarmuka dan Deployment — Membangun antarmuka responsif menggunakan HTML5 dan CSS3 serta melakukan deployment aplikasi melalui Vercel.",
      en: "Interface & Deployment — Built the responsive interface using HTML5 and CSS3 and deployed the application through Vercel.",
    },
  ],

  features: [
    {
      id: "Peta interaktif bangunan dengan dukungan basemap Orthophoto 2023, ESRI Satellite, dan OpenStreetMap.",
      en: "Interactive building map with Orthophoto 2023, ESRI Satellite, and OpenStreetMap basemaps.",
    },
    {
      id: "Pencarian multi-kriteria berdasarkan kemantren, kelurahan, koordinat, ID, dan alamat bangunan.",
      en: "Multi-criteria search by administrative area, coordinates, building ID, and address.",
    },
    {
      id: "Filter dinamis dan pengaturan simbologi berdasarkan fungsi serta status izin bangunan.",
      en: "Dynamic filtering and thematic symbology based on building function and permit status.",
    },
    {
      id: "KPI dan ringkasan statistik yang mengikuti hasil filter data aktif.",
      en: "KPIs and statistical summaries that respond to active data filters.",
    },
    {
      id: "Analisis komposisi fungsi bangunan dan tren penerbitan PBG periode 2022–2026.",
      en: "Building function composition and PBG issuance trend analysis for 2022–2026.",
    },
    {
      id: "Analisis distribusi jumlah bangunan per kemantren dan 10 kelurahan dengan jumlah bangunan terbanyak.",
      en: "Building distribution analysis by administrative district and the top 10 urban villages by building count.",
    },
    {
      id: "Analisis karakteristik luas tutupan atap bangunan.",
      en: "Building roof area analysis.",
    },
    {
      id: "Visualisasi grafik statistik interaktif dan rekapitulasi informasi bangunan.",
      en: "Interactive statistical charts and building information summaries.",
    },
  ],

  architecture: {
    id: "Data Spasial (GeoJSON) + Atribut Bangunan → JavaScript → Leaflet JS → Filter & Analisis Data → Chart.js → Dasbor WebGIS → Vercel.",
    en: "Spatial Data (GeoJSON) + Building Attributes → JavaScript → Leaflet JS → Data Filtering & Analytics → Chart.js → WebGIS Dashboard → Vercel.",
  },

  links: [],

  evidence: [
    {
      kind: "image",
      src: "assets/img/webgis/sibangjo2.png",
      label: {
        id: "Dasbor Utama dan Peta Persebaran Bangunan",
        en: "Main Dashboard & Building Distribution Map",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/sibangjo3.png",
      label: {
        id: "Pencarian Bangunan Berdasarkan Wilayah, Koordinat, ID, dan Alamat",
        en: "Building Search by Administrative Area, Coordinates, ID & Address",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/sibangjo4.png",
      label: {
        id: "Filter Multi-Atribut dan Simbologi Tematik Bangunan",
        en: "Multi-Attribute Filtering & Building Thematic Symbology",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/sibangjo5.png",
      label: {
        id: "KPI dan Ringkasan Statistik Bangunan",
        en: "Building KPIs & Statistical Summary",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/sibangjo6.png",
      label: {
        id: "Analisis Otomatis Karakteristik dan Distribusi Bangunan",
        en: "Automated Building Characteristics & Distribution Analysis",
      },
    },
    {
      kind: "image",
      src: "assets/img/webgis/sibangjo7.png",
      label: {
        id: "Grafik Statistik dan Tren Penerbitan PBG",
        en: "Statistical Charts & PBG Issuance Trends",
      },
    },
  ],
},

    /* ============================================================
     7. WEBGIS NASIONAL KONEKTIVITAS & DEMOKRASI
     ============================================================ */
    {
      id: "national",
      title: {
        id: "WebGIS Nasional Konektivitas & Demokrasi",
        en: "National Connectivity & Democracy WebGIS",
      },
      client: {
        id: "Kementerian Koordinator Bidang Politik dan Keamanan RI",
        en: "Coordinating Ministry for Political and Security Affairs, Indonesia",
      },
      via: "MagangHub Kemnaker · Biro Humas, Data, dan Informasi",
      year: "2026",
      cover: "assets/img/dashboard/idicoverage.webp",

      short: {
        id: "Integrasi data demokrasi dan konektivitas digital untuk eksplorasi indikator serta analisis spasial lintas wilayah.",
        en: "Democracy and digital connectivity data integration for cross-regional indicator exploration and spatial analysis.",
      },

      tools: [
        "PostgreSQL",
        "PostGIS",
        "PHP",
        "Leaflet JS",
        "JavaScript",
        "QGIS",
      ],

      summary: {
        id: "WebGIS tematik untuk menyajikan informasi Indeks Demokrasi Indonesia, infrastruktur menara BTS, dan cakupan sinyal telekomunikasi 2G–5G. Dalam penugasan di Biro Humas, Data, dan Informasi Kemenko Polkam, kontribusi berfokus pada identifikasi, pengolahan, validasi, integrasi, dan analisis data geospasial serta penyajian informasi lintas wilayah untuk mendukung kebutuhan analisis dan informasi kebijakan.",
        en: "A thematic WebGIS presenting the Indonesian Democracy Index, BTS tower infrastructure, and 2G–5G telecommunications coverage. During the assignment at the Ministry's Bureau of Public Relations, Data, and Information, the contribution focused on geospatial data identification, processing, validation, integration, and analysis, as well as cross-regional information presentation to support policy analysis and information needs.",
      },

      contribution: {
        id: "Berperan sebagai Surveyor pada Sub Data dalam mendukung identifikasi, pengolahan, validasi, integrasi, dan analisis data geospasial. Mendukung penyajian indikator tematik nasional melalui WebGIS serta menghubungkan informasi spasial dengan kebutuhan analisis sektoral dan kebijakan.",
        en: "Served as a Surveyor in the Data Subdivision, supporting geospatial data identification, processing, validation, integration, and analysis. Contributed to national thematic indicator presentation through WebGIS and connected spatial information with sectoral and policy analysis needs.",
      },

      mechanisms: [
        {
          id: "Mengidentifikasi dan menghimpun data indikator demokrasi serta infrastruktur telekomunikasi dari sumber data terkait.",
          en: "Identified and compiled democracy indicators and telecommunications infrastructure data from relevant sources.",
        },
        {
          id: "Melakukan pemeriksaan dan pengolahan data geospasial menggunakan QGIS.",
          en: "Performed geospatial data inspection and processing using QGIS.",
        },
        {
          id: "Mengintegrasikan data atribut dan spasial menggunakan PostgreSQL dan PostGIS.",
          en: "Integrated attribute and spatial data using PostgreSQL and PostGIS.",
        },
        {
          id: "Mendukung penyajian layer tematik menggunakan PHP, JavaScript, dan Leaflet JS.",
          en: "Supported thematic layer presentation using PHP, JavaScript, and Leaflet JS.",
        },
        {
          id: "Menyusun informasi berdasarkan wilayah administrasi untuk mendukung eksplorasi dan perbandingan indikator.",
          en: "Organized information by administrative regions to support indicator exploration and comparison.",
        },
      ],

      features: [
        {
          id: "Integrasi informasi Indeks Demokrasi Indonesia.",
          en: "Indonesian Democracy Index information integration.",
        },
        {
          id: "Visualisasi spasial lokasi infrastruktur menara BTS.",
          en: "Spatial visualization of BTS tower infrastructure locations.",
        },
        {
          id: "Penyajian cakupan sinyal telekomunikasi 2G–5G.",
          en: "Presentation of 2G–5G telecommunications coverage.",
        },
        {
          id: "Eksplorasi indikator tematik berdasarkan wilayah administrasi.",
          en: "Thematic indicator exploration by administrative region.",
        },
        {
          id: "Integrasi informasi geospasial untuk mendukung analisis sektoral dan kebijakan.",
          en: "Geospatial information integration to support sectoral and policy analysis.",
        },
      ],

      architecture: {
        id: "Data indikator dan geospasial → QGIS (pengolahan dan validasi) → PostgreSQL / PostGIS → PHP → JavaScript + Leaflet JS → WebGIS tematik nasional.",
        en: "Indicator and geospatial data → QGIS (processing and validation) → PostgreSQL / PostGIS → PHP → JavaScript + Leaflet JS → National thematic WebGIS.",
      },

      links: [],
      evidence: [
        {
          kind: "image",
          src: "assets/img/dashboard/idicoverage.webp",
          label: {
            id: "Visualisasi IDI dan cakupan konektivitas",
            en: "Democracy Index and connectivity coverage visualization",
          },
        },
      ],
    },

    /* ============================================================
     8. SIAKNA
     ============================================================ */
    {
      id: "siakna",
      academic: true,
      title: "SIAKNA",
      client: {
        id: "Skripsi · PT KAI Stasiun Solo Balapan",
        en: "Undergraduate Thesis · PT KAI Solo Balapan Station",
      },
      year: "2025",
      cover: "assets/img/dashboard/siakna.webp",

      short: {
        id: "WebGIS inventarisasi aset komersial non-angkutan dengan integrasi data survei, peta, dan informasi pemanfaatan.",
        en: "Non-transport commercial asset inventory WebGIS integrating survey data, maps, and utilization information.",
      },

      tools: [
        "Leaflet JS",
        "PHP",
        "MySQL",
        "JavaScript",
        "HTML5",
        "CSS3",
        "QGIS",
      ],

      summary: {
        id: "Sistem informasi geospasial untuk inventarisasi dan visualisasi aset komersial non-angkutan PT KAI di Stasiun Solo Balapan. Proyek tugas akhir ini mengintegrasikan data spasial hasil survei dengan informasi atribut aset untuk mendukung penelusuran lokasi, pengelolaan inventaris, dan penyajian informasi pemanfaatan aset.",
        en: "A geospatial information system for inventorying and visualizing PT KAI's non-transport commercial assets at Solo Balapan Station. This undergraduate thesis integrates surveyed spatial data with asset attributes to support location retrieval, inventory management, and asset utilization information.",
      },

      contribution: {
        id: "Merancang dan mengembangkan prototipe WebGIS inventarisasi aset; mengolah dan mengintegrasikan data spasial hasil survei; serta membangun fungsi pengelolaan, pencarian, dan penyajian informasi aset berbasis web.",
        en: "Designed and developed an asset inventory WebGIS prototype; processed and integrated surveyed spatial data; and implemented web-based asset management, search, and information presentation.",
      },

      mechanisms: [
        {
          id: "Mengolah dan memeriksa data spasial aset menggunakan QGIS.",
          en: "Processed and inspected asset spatial data using QGIS.",
        },
        {
          id: "Mengelola informasi atribut aset menggunakan basis data MySQL.",
          en: "Managed asset attribute information using a MySQL database.",
        },
        {
          id: "Menggunakan PHP untuk menghubungkan antarmuka aplikasi dengan basis data.",
          en: "Used PHP to connect the application interface with the database.",
        },
        {
          id: "Menggunakan Leaflet JS untuk menyajikan lokasi dan informasi aset dalam peta interaktif.",
          en: "Used Leaflet JS to present asset locations and information on an interactive map.",
        },
      ],

      features: [
        {
          id: "Inventarisasi dan visualisasi lokasi aset komersial non-angkutan.",
          en: "Inventory and visualization of non-transport commercial asset locations.",
        },
        {
          id: "Pengelolaan informasi aset melalui operasi CRUD.",
          en: "Asset information management through CRUD operations.",
        },
        {
          id: "Pencarian dan penelusuran informasi aset.",
          en: "Asset search and information retrieval.",
        },
        {
          id: "Penyajian informasi pemanfaatan dan penyewaan aset.",
          en: "Presentation of asset utilization and leasing information.",
        },
      ],

      architecture: {
        id: "Data survei dan spasial → QGIS → MySQL → PHP → JavaScript + Leaflet JS → WebGIS inventarisasi aset.",
        en: "Survey and spatial data → QGIS → MySQL → PHP → JavaScript + Leaflet JS → Asset inventory WebGIS.",
      },

      links: [],
      evidence: [
        {
          kind: "image",
          src: "assets/img/dashboard/siakna.webp",
          label: {
            id: "Peta inventarisasi dan informasi aset",
            en: "Asset inventory map and information",
          },
        },
      ],
    },

    /* ============================================================
     9. WEBGIS DESA WISATA MEJING
     ============================================================ */
    {
      id: "mejing",
      academic: true,
      title: {
        id: "WebGIS Desa Wisata Mejing",
        en: "Mejing Tourism Village WebGIS",
      },
      client: {
        id: "KKN-PPM Universitas Gadjah Mada",
        en: "Universitas Gadjah Mada Community Service Program",
      },
      year: "2024",
      cover: "assets/img/dashboard/mejing.webp",

      short: {
        id: "Prototipe WebGIS 2D dan visualisasi model 3D untuk pemetaan potensi serta perencanaan desa wisata.",
        en: "A 2D WebGIS and 3D visualization prototype for tourism potential mapping and village planning.",
      },

      tools: [
        "Leaflet JS",
        "PHP",
        "JavaScript",
        "HTML5",
        "CSS3",
        "SketchUp",
        "QGIS",
      ],

      summary: {
        id: "Prototipe sistem informasi geospasial untuk mendukung pemetaan potensi dan perencanaan pengembangan Desa Wisata Mejing. Proyek menggabungkan pengolahan data spasial, peta interaktif 2D, dan model 3D sebagai media penyajian informasi kawasan serta rencana pengembangan desa wisata.",
        en: "A geospatial information system prototype supporting potential mapping and development planning for Mejing Tourism Village. The project combines spatial data processing, interactive 2D maps, and 3D models to present area information and tourism village development plans.",
      },

      contribution: {
        id: "Mendukung pengolahan data geospasial, penyusunan peta tematik, dan pengembangan prototipe WebGIS; serta mengintegrasikan informasi peta 2D dengan model 3D untuk penyajian rencana kawasan.",
        en: "Supported geospatial data processing, thematic map preparation, and WebGIS prototype development; and integrated 2D map information with 3D models for area planning presentation.",
      },

      mechanisms: [
        {
          id: "Mengolah data spasial dan menyiapkan layer tematik menggunakan QGIS.",
          en: "Processed spatial data and prepared thematic layers using QGIS.",
        },
        {
          id: "Menggunakan Leaflet JS untuk menyajikan informasi geospasial dalam peta interaktif 2D.",
          en: "Used Leaflet JS to present geospatial information in interactive 2D maps.",
        },
        {
          id: "Menyusun model 3D kawasan menggunakan SketchUp sebagai representasi visual rencana pengembangan.",
          en: "Created 3D area models using SketchUp to visually represent development plans.",
        },
        {
          id: "Menggunakan PHP dan JavaScript untuk mendukung fungsi serta antarmuka aplikasi.",
          en: "Used PHP and JavaScript to support application functionality and interface.",
        },
      ],

      features: [
        {
          id: "Peta interaktif informasi spasial desa wisata.",
          en: "Interactive map for tourism village spatial information.",
        },
        {
          id: "Pemetaan dan penyajian potensi kawasan.",
          en: "Area potential mapping and presentation.",
        },
        {
          id: "Integrasi informasi geospasial 2D dan model 3D.",
          en: "Integration of 2D geospatial information and 3D models.",
        },
        {
          id: "Visualisasi rencana pengembangan kawasan desa wisata.",
          en: "Visualization of tourism village development plans.",
        },
      ],

      architecture: {
        id: "Data spasial → QGIS → Leaflet JS → WebGIS 2D. Model kawasan → SketchUp → Visualisasi 3D → Informasi perencanaan.",
        en: "Spatial data → QGIS → Leaflet JS → 2D WebGIS. Area model → SketchUp → 3D visualization → Planning information.",
      },

      links: [],
      evidence: [
        {
          kind: "image",
          src: "assets/img/dashboard/mejing.webp",
          label: {
            id: "Prototipe WebGIS Desa Wisata Mejing",
            en: "Mejing Tourism Village WebGIS prototype",
          },
        },
      ],
    },
  ],

  mapCategories: [
    {
      id: "kai",
      label: { id: "Aset Perkeretaapian", en: "Railway Assets" },
      note: {
        id: "PT KAI: 523 lembar peta aset (DAOP 7.1 Madiun & DAOP 6.4 Magelang) dan survei GNSS batas aset di 4 stasiun DAOP 6.",
        en: "PT KAI: 523 asset map sheets (DAOP 7.1 Madiun & DAOP 6.4 Magelang) and GNSS boundary surveys at 4 DAOP 6 stations.",
      },
    },
    {
      id: "nasional",
      label: { id: "Tematik Nasional", en: "National Thematic" },
      note: {
        id: "Kemenko Polkam: 50 visualisasi tematik untuk analisis kebijakan.",
        en: "Kemenko Polkam: 50 thematic visuals for policy analysis.",
      },
    },
    {
      id: "analisis",
      label: { id: "Analisis Spasial", en: "Spatial Analysis" },
      note: {
        id: "Mitigasi bencana, pemilihan lokasi, dan perencanaan wilayah (QGIS, ArcGIS).",
        en: "Hazard mitigation, site selection, and regional planning (QGIS, ArcGIS).",
      },
    },
    {
      id: "terestris",
      label: { id: "Survei Terestris", en: "Terrestrial Survey" },
      note: {
        id: "Desain jalan dan topografi (QGIS, AutoCAD Civil 3D).",
        en: "Road design and topography (QGIS, AutoCAD Civil 3D).",
      },
    },
    {
      id: "tambang",
      label: { id: "Tambang", en: "Mining" },
      note: {
        id: "Eksplorasi dan perencanaan tambang (Surpac).",
        en: "Mine exploration and planning (Surpac).",
      },
    },
    {
      id: "hidrografi",
      label: { id: "Hidrografi", en: "Hydrography" },
      note: {
        id: "Peta batimetri hasil survei hidrografi (QGIS).",
        en: "Bathymetric maps from hydrographic surveys (QGIS).",
      },
    },
  ],
  maps: [
    {
      cat: "kai",
      src: "assets/img/maps/kna.webp",
      org: "PT KAI",
      title: { id: "Peta tematik aset rel", en: "Railway asset thematic map" },
    },
    {
      cat: "kai",
      src: "assets/img/maps/klaten.webp",
      org: "PT KAI DAOP 6",
      title: { id: "Georeferensi Grondkaart", en: "Grondkaart georeferencing" },
    },
    {
      cat: "nasional",
      src: "assets/img/maps/idi.webp",
      org: "Kemenko Polkam RI",
      title: {
        id: "Peta tematik Indeks Demokrasi Indonesia",
        en: "Indonesian Democracy Index thematic map",
      },
    },
    {
      cat: "nasional",
      src: "assets/img/maps/konflik.webp",
      org: "Kemenko Polkam RI",
      title: { id: "Peta konflik sosial", en: "Social conflict map" },
    },
    {
      cat: "analisis",
      src: "assets/img/maps/risiko.webp",
      title: {
        id: "Risiko kebakaran hutan, Kabupaten Bogor",
        en: "Forest fire risk, Bogor Regency",
      },
    },
    {
      cat: "analisis",
      src: "assets/img/maps/bahaya.webp",
      title: {
        id: "Bahaya tanah longsor, Kecamatan Bandungan",
        en: "Landslide hazard, Bandungan District",
      },
    },
    {
      cat: "analisis",
      src: "assets/img/maps/bendungan.webp",
      title: {
        id: "Lokasi alternatif pembangunan bendungan",
        en: "Alternative dam site selection",
      },
    },
    {
      cat: "analisis",
      src: "assets/img/maps/lahan.webp",
      title: {
        id: "Penutup dan penggunaan lahan, Kalurahan Wonolelo",
        en: "Land cover and land use, Wonolelo Village",
      },
    },
    {
      cat: "analisis",
      src: "assets/img/maps/sarana.webp",
      title: {
        id: "Sarana dan prasarana, Kalurahan Wonolelo",
        en: "Public facilities, Wonolelo Village",
      },
    },
    {
      cat: "analisis",
      src: "assets/img/maps/citra.webp",
      title: {
        id: "Peta citra, Kalurahan Wonolelo",
        en: "Imagery map, Wonolelo Village",
      },
    },
    {
      cat: "analisis",
      src: "assets/img/maps/mejing.webp",
      title: {
        id: "Rencana pengembangan wisata Dusun Mejing",
        en: "Tourism development plan, Mejing Hamlet",
      },
    },
    {
      cat: "terestris",
      src: "assets/img/maps/horizontal.webp",
      title: {
        id: "Desain lengkung horizontal jalan",
        en: "Horizontal road alignment",
      },
    },
    {
      cat: "terestris",
      src: "assets/img/maps/vertikal.webp",
      title: {
        id: "Desain lengkung vertikal overpass",
        en: "Vertical overpass alignment",
      },
    },
    {
      cat: "terestris",
      src: "assets/img/maps/topografi.webp",
      title: { id: "Peta topografi", en: "Topographic map" },
    },
    {
      cat: "tambang",
      src: "assets/img/maps/sebaran.webp",
      title: { id: "Sebaran titik bor", en: "Drillhole distribution" },
    },
    {
      cat: "tambang",
      src: "assets/img/maps/jalan.webp",
      title: { id: "Rencana jalan tambang", en: "Mine haul road plan" },
    },
    {
      cat: "tambang",
      src: "assets/img/maps/floor.webp",
      title: {
        id: "Kontur struktur floor seam A",
        en: "Floor structure contour, seam A",
      },
    },
    {
      cat: "tambang",
      src: "assets/img/maps/roof.webp",
      title: {
        id: "Kontur struktur roof seam A",
        en: "Roof structure contour, seam A",
      },
    },
    {
      cat: "hidrografi",
      src: "assets/img/maps/sermo.webp",
      title: {
        id: "Batimetri Waduk Sermo, Kulon Progo",
        en: "Sermo Reservoir bathymetry, Kulon Progo",
      },
    },
    {
      cat: "hidrografi",
      src: "assets/img/maps/pelabuhan.webp",
      title: {
        id: "Batimetri Pelabuhan Cigading, Serang",
        en: "Cigading Port bathymetry, Serang",
      },
    },
  ],

  /* ===================================================== DATA ANALYST ======= */
  dashCategories: [
    {
      id: "kebijakan",
      label: { id: "Dashboard Kebijakan", en: "Policy Dashboards" },
      note: {
        id: "Kemenko Polkam: 19 dashboard Tableau dan 1 Power BI. Data dibersihkan, divalidasi, dan diintegrasikan sebelum divisualisasikan.",
        en: "Kemenko Polkam: 19 Tableau and 1 Power BI dashboards. Data cleaned, validated, and integrated before visualization.",
      },
    },
    {
      id: "asesmen",
      label: { id: "Asesmen & Aset", en: "Assessment & Assets" },
      note: {
        id: "Gap analysis kinerja Simpul Jaringan (IKSJIG) dan dashboard KPI aset komersial PT KAI.",
        en: "Network node performance gap analysis (IKSJIG) and a PT KAI commercial asset KPI dashboard.",
      },
    },
    {
      id: "tatakelola",
      label: { id: "Tata Kelola Data", en: "Data Governance" },
      note: {
        id: "Paket tata kelola data Indeks Demokrasi Indonesia 2021–2025: SOP, SPD, metadata ISO 19115, dan QC/QE/QA.",
        en: "Indonesian Democracy Index data governance package 2021–2025: SOP, Data Product Specification, ISO 19115 metadata, and QC/QE/QA.",
      },
    },
  ],
  dashboards: [
    {
      cat: "kebijakan",
      src: "assets/img/dashboard/ikkepp.webp",
      org: "Kemenko Polkam RI",
      tableau: "",
      title: {
        id: "Indeks Kepatuhan Kode Etik Penyelenggaraan Pemilu (IKKEPP), 2024",
        en: "Election Organizer Code of Ethics Compliance Index (IKKEPP), 2024",
      },
    },
    {
      cat: "kebijakan",
      src: "assets/img/dashboard/bts.webp",
      org: "Kemenko Polkam RI",
      tableau: "",
      title: {
        id: "Infrastruktur telekomunikasi daerah (jumlah BTS), 2025",
        en: "Regional telecom infrastructure (BTS count), 2025",
      },
    },
    {
      cat: "kebijakan",
      src: "assets/img/dashboard/coverage.webp",
      org: "Kemenko Polkam RI",
      tableau: "",
      title: {
        id: "Cakupan sinyal di Indonesia, 2023–2025",
        en: "Signal coverage in Indonesia, 2023–2025",
      },
    },
    {
      cat: "kebijakan",
      src: "assets/img/dashboard/idi.webp",
      org: "Kemenko Polkam RI",
      tableau: "",
      title: {
        id: "Indeks Demokrasi Indonesia, 2021–2025",
        en: "Indonesian Democracy Index, 2021–2025",
      },
    },
    {
      cat: "kebijakan",
      src: "assets/img/dashboard/ikp.webp",
      org: "Kemenko Polkam RI",
      tableau: "",
      title: {
        id: "Indeks Kerawanan Pemilu (IKP), 2024",
        en: "Election Vulnerability Index (IKP), 2024",
      },
    },
    {
      cat: "kebijakan",
      src: "assets/img/dashboard/skt.webp",
      org: "Kemenko Polkam RI",
      tableau: "",
      title: {
        id: "Organisasi masyarakat ber-SKT, 2024",
        en: "Registered community organizations (SKT), 2024",
      },
    },
    {
      cat: "kebijakan",
      src: "assets/img/dashboard/prov.webp",
      org: "Kemenko Polkam RI",
      tableau: "",
      title: {
        id: "Indikator daerah per provinsi, 2022",
        en: "Regional indicators by province, 2022",
      },
    },
    {
      cat: "kebijakan",
      src: "assets/img/dashboard/rekomendasi2224.webp",
      org: "Kemenko Polkam RI",
      tableau: "",
      title: {
        id: "Rekapitulasi rekomendasi kebijakan, 2022–2024",
        en: "Policy recommendation recap, 2022–2024",
      },
    },
    {
      cat: "kebijakan",
      src: "assets/img/dashboard/rekomendasi25.webp",
      org: "Kemenko Polkam RI",
      tableau: "",
      title: {
        id: "Rekapitulasi rekomendasi kebijakan, 2025",
        en: "Policy recommendation recap, 2025",
      },
    },
    {
      cat: "kebijakan",
      src: "assets/img/dashboard/anggaran26.webp",
      org: "Kemenko Polkam RI",
      tableau: "",
      title: {
        id: "Anggaran layanan sarana & prasarana internal, 2026",
        en: "Internal facilities service budget, 2026",
      },
    },
    {
      cat: "asesmen",
      src: "assets/img/dashboard/iksjig.webp",
      org: "Kemenko Polkam RI",
      title: {
        id: "Asesmen kinerja Simpul Jaringan Informasi Geospasial (IKSJIG)",
        en: "Geospatial Network Node performance assessment (IKSJIG)",
      },
    },
    {
      cat: "asesmen",
      src: "assets/img/dashboard/solo.webp",
      org: "PT KAI · Solo Balapan",
      title: {
        id: "Dashboard aset komersial non-angkutan",
        en: "Non-transport commercial asset dashboard",
      },
    },
    {
      cat: "tatakelola",
      src: "assets/img/docs/sop.webp",
      org: "Kemenko Polkam RI",
      title: {
        id: "Standar Operasional Prosedur",
        en: "Standard Operating Procedure",
      },
    },
    {
      cat: "tatakelola",
      src: "assets/img/docs/spd.webp",
      org: "Kemenko Polkam RI",
      title: {
        id: "Spesifikasi Produk Data",
        en: "Data Product Specification",
      },
    },
    {
      cat: "tatakelola",
      src: "assets/img/docs/metadata.webp",
      org: "Kemenko Polkam RI",
      title: { id: "Metadata ISO 19115", en: "ISO 19115 metadata" },
    },
    {
      cat: "tatakelola",
      src: "assets/img/docs/qc.webp",
      org: "Kemenko Polkam RI",
      title: { id: "Quality Control (QC)", en: "Quality Control (QC)" },
    },
    {
      cat: "tatakelola",
      src: "assets/img/docs/qe.webp",
      org: "Kemenko Polkam RI",
      title: { id: "Quality Evaluation (QE)", en: "Quality Evaluation (QE)" },
    },
    {
      cat: "tatakelola",
      src: "assets/img/docs/qa.webp",
      org: "Kemenko Polkam RI",
      title: { id: "Quality Assurance (QA)", en: "Quality Assurance (QA)" },
    },
  ],

/* ============================================================
   PENGALAMAN
============================================================ */
experience: [
  {
    org: "PT Total Geo Survey",
    location: "Yogyakarta",
    role: {
      id: "Full-Stack WebGIS Developer",
      en: "Full-Stack WebGIS Developer",
    },
    period: {
      id: "Agu 2026 – Sekarang",
      en: "Aug 2026 – Present",
    },
    short: {
  id: "Pengembangan WebGIS untuk tiga program DPUPKP Kota Yogyakarta, satu program Dinas PUBMPR Bojonegoro, dan dua program lanskap di Timor-Leste.",
  en: "Developing WebGIS platforms for three DPUPKP programs in Yogyakarta City, one PUBMPR program in Bojonegoro Regency, and two landscape programs in Timor-Leste.",
},
    points: [
      {
        id: "DPPT Bojonegoro: pengelolaan 672 bidang tanah, integrasi PostGIS–Supabase, autentikasi berbasis peran, dan deployment Vercel.",
        en: "DPPT Bojonegoro: managed 672 land parcels, integrated PostGIS with Supabase, implemented role-based authentication, and deployed on Vercel.",
      },
      {
        id: "Ainaro–Belulik dan Caraulun–Suai (Timor-Leste): pengembangan WebGIS 3D menggunakan Next.js dan MapLibre.",
        en: "Ainaro–Belulik and Caraulun–Suai (Timor-Leste): developed 3D WebGIS platforms using Next.js and MapLibre.",
      },
      {
        id: "Pemrosesan orthophoto ECW dan DTM skala besar menggunakan GDAL menjadi XYZ tiles multi-zoom.",
        en: "Processed large-scale ECW orthophotos and DTM data with GDAL into multi-zoom XYZ tiles.",
      },
      {
        id: "Pengembangan SIBANGJO, SITIJO, dan LINTAS untuk DPUPKP Kota Yogyakarta.",
        en: "Developed SIBANGJO, SITIJO, and LINTAS for Yogyakarta City’s Public Works, Housing, and Settlement Areas Agency.",
      },
    ],
  },
  {
  org: "PT Kereta Api Indonesia (Persero)",
  location: "Remote",
  role: {
    id: "Geospatial Data Processing Specialist (Freelance)",
    en: "Geospatial Data Processing Specialist (Freelance)",
  },
  period: {
    id: "[Periode pekerjaan Madiun]",
    en: "[Madiun work period]",
  },
  short: {
    id: "Penyusunan 473 lembar peta tematik aset perkeretaapian di 14 kecamatan sepanjang jalur Madiun–Slahung.",
    en: "Produced 473 thematic railway asset map sheets across 14 subdistricts along the Madiun–Slahung line.",
  },
  points: [],
},
  {
    org: "Kemenko Polkam RI",
    location: "Jakarta",
    role: {
      id: "Surveyor Pemetaan / Data Analyst (Magang)",
      en: "Mapping Surveyor / Data Analyst (Internship)",
    },
    period: {
      id: "Des 2025 – Jun 2026",
      en: "Dec 2025 – Jun 2026",
    },
    short: {
      id: "WebGIS nasional, 20 dashboard, 50 visualisasi tematik, dan penguatan tata kelola data IDI.",
      en: "National WebGIS, 20 dashboards, 50 thematic visualizations, and strengthened IDI data governance.",
    },
    points: [
      {
        id: "Pengembangan WebGIS nasional untuk IDI, BTS, dan cakupan sinyal 2G–5G yang terintegrasi dengan Satu Data Indonesia.",
        en: "Developed a national WebGIS for IDI, BTS, and 2G–5G network coverage, integrated with Satu Data Indonesia.",
      },
      {
        id: "Penyusunan SOP, Spesifikasi Produk Data (SPD), metadata, serta QC/QE/QA untuk data IDI 2021–2025.",
        en: "Prepared SOPs, Data Product Specifications, metadata, and QC/QE/QA procedures for 2021–2025 IDI data.",
      },
      {
        id: "Pengembangan 19 dashboard Tableau dan 1 dashboard Power BI, serta penyusunan 3 laporan insight berbasis data.",
        en: "Developed 19 Tableau dashboards and 1 Power BI dashboard, and produced 3 data-driven insight reports.",
      },
    ],
  },
{
  org: "PT Kereta Api Indonesia (Persero)",
  location: "Remote",
  role: {
    id: "Geospatial Data Processing Specialist (Freelance)",
    en: "Geospatial Data Processing Specialist (Freelance)",
  },
  period: {
    id: "[Periode pekerjaan Magelang]",
    en: "[Magelang work period]",
  },
  short: {
    id: "Penyusunan 50 lembar peta tematik aset perkeretaapian di 9 area DAOP 6.4 Magelang.",
    en: "Produced 50 thematic railway asset map sheets across 9 areas in DAOP 6.4 Magelang.",
  },
  points: [],
},
{
  org: "PT Total Geo Survey",
  location: "Yogyakarta",
  role: {
    id: "Full-Stack WebGIS Developer",
    en: "Full-Stack WebGIS Developer",
  },
  period: {
    id: "Sep – Des 2025",
    en: "Sep – Dec 2025",
  },
  short: {
    id: "Pengembangan SITIJO dan LINTAS untuk pemetaan infrastruktur perkotaan dan manajemen aset jembatan.",
    en: "Developed SITIJO and LINTAS for urban infrastructure mapping and bridge asset management.",
  },
  points: [
    {
      id: "Mengembangkan SITIJO Urban Infrastructure WebGIS untuk DPUPKP Kota Yogyakarta dengan 11 layer data infrastruktur perkotaan.",
      en: "Developed the SITIJO Urban Infrastructure WebGIS for Yogyakarta City DPUPKP, covering 11 urban infrastructure data layers.",
    },
    {
      id: "Merancang dan mengimplementasikan frontend dan backend SITIJO menggunakan PHP, JavaScript, MySQL, dan Leaflet.js.",
      en: "Designed and implemented SITIJO's frontend and backend using PHP, JavaScript, MySQL, and Leaflet.js.",
    },
    {
      id: "Mengembangkan LINTAS Bridge Asset WebGIS dari awal, mencakup manajemen data spasial dan visualisasi 3D untuk enam aset jembatan menggunakan CesiumJS.",
      en: "Developed the LINTAS Bridge Asset WebGIS from the ground up, implementing spatial data management and 3D visualization for six bridge assets using CesiumJS.",
    },
  ],
},
  {
    org: "PT KAI DAOP 6 Yogyakarta",
    location: "Yogyakarta",
    role: {
      id: "Geodetic Engineer (Magang)",
      en: "Geodetic Engineer (Internship)",
    },
    period: {
      id: "Jan – Mar 2025",
      en: "Jan – Mar 2025",
    },
    short: {
      id: "Survei batas aset berbasis GNSS di 4 stasiun dan georeferensi Grondkaart historis.",
      en: "Conducted GNSS-based asset boundary surveys at 4 stations and georeferenced historical Grondkaart maps.",
    },
    points: [],
  },
  
  {
    org: "ATR/BPN Kabupaten Klaten",
    location: "Klaten",
    role: {
      id: "Asisten Digitalisasi Dokumen (Magang)",
      en: "Document Digitization Assistant (Internship)",
    },
    period: {
      id: "Jan 2023",
      en: "Jan 2023",
    },
    short: {
      id: "Digitalisasi dan validasi dokumen sertifikat tanah.",
      en: "Digitized and validated land certificate documents.",
    },
    points: [],
  },
],

  /* ================================================================ SKILLS == */

  skills: [
    {
      group: {
        id: "WebGIS Engineering & Frontend",
        en: "WebGIS Engineering & Frontend",
      },
      items: [
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript",
        "MapLibre GL JS",
        "CesiumJS",
        "Leaflet JS",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Bootstrap",
        "Radix UI",
        "Lucide",
      ],
    },
    {
      group: {
        id: "Spatial Analysis & Geospatial Libraries",
        en: "Spatial Analysis & Geospatial Libraries",
      },
      items: [
        "Turf.js",
        "proj4",
        "GeoJSON",
        "PMTiles",
        "XYZ Tiles",
        "3D Terrain Visualization",
        "Spatial Measurement",
        "Coordinate Transformation",
        "Elevation Profile",
        "Buffer Analysis",
        "Overlay Analysis",
        "Proximity Analysis",
      ],
    },
    {
      group: {
        id: "Backend & Spatial Database",
        en: "Backend & Spatial Database",
      },
      items: [
        "PostgreSQL",
        "PostGIS",
        "MySQL",
        "Supabase",
        "PHP",
        "SQL",
        "REST API",
        "Auth.js",
        "JWT",
        "Zod",
        "Jose",
        "bcryptjs",
      ],
    },
    {
      group: {
        id: "Geospatial Data Engineering",
        en: "Geospatial Data Engineering",
      },
      items: [
        "GDAL",
        "QGIS",
        "ArcGIS",
        "Raster Processing",
        "Vector Data Processing",
        "Orthophoto Processing",
        "Digital Terrain Model",
        "Raster Tiling",
        "Coordinate Reference Systems",
        "Geospatial Data Integration",
        "Metadata Management",
      ],
    },
    {
      group: {
        id: "Cloud Infrastructure & Deployment",
        en: "Cloud Infrastructure & Deployment",
      },
      items: [
        "Vercel",
        "Cloudflare R2",
        "Cloudflare Workers",
        "Git",
        "GitHub",
        "GitHub Pages",
        "PMTiles Hosting",
        "Web Map Tile Delivery",
      ],
    },
    {
      group: {
        id: "State & Data Management",
        en: "State & Data Management",
      },
      items: [
        "Zustand",
        "TanStack Query",
        "Modular Application Architecture",
        "Layer Management",
        "Dataset Cataloging",
        "Asynchronous Data Fetching",
      ],
    },
    {
      group: {
        id: "Geodetic Surveying",
        en: "Geodetic Surveying",
      },
      items: [
        "GNSS/RTK",
        "Total Station",
        "Waterpass",
        "Survei Kadastral",
        "Georeferensi Grondkaart",
        "Topographic Survey",
        "Engineering Survey",
      ],
    },
    {
      group: {
        id: "Data Analytics & Governance",
        en: "Data Analytics & Governance",
      },
      items: [
        "Tableau",
        "Power BI",
        "Microsoft Excel",
        "Exploratory Data Analysis",
        "Data Validation",
        "Data Integration",
        "SOP & SPD",
        "Metadata ISO 19115",
        "Quality Control",
        "Quality Evaluation",
        "Quality Assurance",
      ],
    },
  ],

  /* ========================================================== SERTIFIKASI == */
  certifications: [
    { name: "Data Analyst", issuer: "BNSP", year: "2026", highlight: true },
    {
      name: "Full-Stack Development",
      issuer: "Digital Talent Academy, Komdigi",
      year: "2026",
    },
    {
      name: "Intermediate Assistant Web Developer",
      issuer: "Digital Talent Academy, Komdigi",
      year: "2026",
    },
    {
      name: "Associate Data Scientist + Python",
      issuer: "Digital Talent Academy, Komdigi",
      year: "2026",
    },
    {
      name: "Data Scientist Supervisor",
      issuer: "Digital Talent Academy, Komdigi",
      year: "2026",
    },
    {
      name: "Fundamental of Data Analyst",
      issuer: "DQLab × Digital Talent Academy",
      year: "2026",
    },
    { name: "Google AI Essentials", issuer: "Google × Coursera", year: "2026" },
    {
      name: "Getting Started with Imagery & Remote Sensing",
      issuer: "Esri Training",
      year: "2025",
    },
  ],
};
