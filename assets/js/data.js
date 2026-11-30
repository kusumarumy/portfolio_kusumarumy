/* =============================================================================
   data.js — SATU-SATUNYA FILE YANG PERLU DIEDIT UNTUK MENGGANTI ISI
   -----------------------------------------------------------------------------
   Semua teks dua bahasa: { id: "...", en: "..." }.

   ATURAN PANJANG TEKS (supaya situs tidak penuh tulisan):
   - short    : 1 kalimat, maksimal ±15 kata. Tampil di kartu.
   - summary  : 2–3 kalimat. Hanya tampil di modal (setelah kartu diklik).
   - features : poin-poin singkat. Hanya tampil di modal.

   MENU PORTOFOLIO: webgis (kartu + modal detail), maps (galeri peta), dashboards (galeri dashboard).
   GAMBAR
   - cover  : screenshot utama kartu WebGIS (taruh di assets/img/screenshots/).
              Belum ada file = kartu menampilkan sampul grafis otomatis (tidak error).
   - Thumbnail kartu dibuat otomatis dari path gambar:
       assets/img/maps/x.webp  ->  assets/img/thumbs/maps/x.webp
     Untuk gambar baru, buat juga versi kecil (lebar ±720 px) di folder thumbs/.

   BUKTI DUKUNG (evidence) — jenis yang didukung:
     { kind:'image'|'map'|'doc', src:'assets/img/...', label:{id,en} }
     { kind:'tableau', url:'https://public.tableau.com/views/...', label:{id,en} }
     { kind:'link',    url:'https://...', label:{id,en} }
   TAUTAN AKSI (links): { type:'live'|'github'|'tableau'|'doc'|'link', url:'...' }
   ============================================================================= */

window.SITE = {

  /* ---------------------------------------------------------------- PROFIL -- */
  profile: {
    name: "Wahyu Cahyaningrum Kusumawati",
    role: {
      id: "Full-Stack WebGIS Developer · Geodetic Engineer (UGM)",
      en: "Full-Stack WebGIS Developer · Geodetic Engineer (UGM)"
    },
    tagline: {
      id: "Membangun WebGIS produksi, dari survei GNSS dan olah raster hingga PostGIS dan peta web modern.",
      en: "Building production WebGIS, from GNSS survey and raster processing to PostGIS and modern web maps."
    },
    // CATATAN: CV terbaru menulis Klaten; versi situs lama menulis Cibinong, Bogor. Pakai yang benar.
    location: { id: "Klaten, Jawa Tengah", en: "Klaten, Central Java, Indonesia" },
    email: "wahyucahyaningrumkusumawati@gmail.com",
    phone: "+62 858-4811-0918",
    linkedin: "https://www.linkedin.com/in/wahyu-cahyaningrum-kusumawati/",
    linktree: "https://linktr.ee/kusumarumy",
    github: "",   // isi bila sudah ada repo publik, mis. "https://github.com/kusumarumy"
    photo: "assets/img/people/ningrum.jpg",
    // CV: isi url; tombol hanya tampil untuk yang terisi.
    cv: {
      en: "assets/cv/CV_Wahyu_Cahyaningrum_Kusumawati_EN.pdf",
      id: ""      // taruh versi Bahasa Indonesia lalu isi path-nya di sini
    },
    intro: {
      id: "Saya lulusan Teknik Geodesi UGM yang membangun WebGIS dari hulu ke hilir: survei GNSS dan olah raster, basis data PostGIS, sampai aplikasi web yang ter-deploy. Saat ini saya mengembangkan WebGIS untuk instansi pemerintah di Indonesia dan Timor-Leste bersama PT Total Geo Survey.",
      en: "I'm a UGM Geodetic Engineering graduate who builds WebGIS end to end: GNSS survey and raster processing, PostGIS databases, and deployed web applications. I currently develop WebGIS for public agencies in Indonesia and Timor-Leste with PT Total Geo Survey."
    },
    education: {
      school: "Universitas Gadjah Mada",
      degree: { id: "Sarjana Teknik (S.T.) — Teknik Geodesi", en: "Bachelor of Engineering — Geodetic Engineering" },
      period: "2021 – 2025",
      gpa: "3.53 / 4.00",
      thesis: {
        id: "Pembuatan Sistem Informasi Aset Unit Komersialisasi Non Angkutan PT KAI di Stasiun Solo Balapan",
        en: "Development of an Asset Information System for PT KAI's Non-Transportation Commercial Unit at Solo Balapan Station"
      }
    },
    lastUpdated: "2026-11"
  },

  /* ------------------------------------------------------------ STATISTIK --- */
  /* icon: 'webgis' | 'map' | 'chart' | 'globe' (ikon SVG bawaan, tanpa CDN) */
  stats: [
    { value: 7,   suffix: "",  icon: "webgis", label: { id: "WebGIS untuk klien", en: "Client WebGIS apps" } },
    { value: 530, suffix: "+", icon: "map",    label: { id: "Lembar peta tematik", en: "Thematic map sheets" } },
    { value: 20,  suffix: "",  icon: "chart",  label: { id: "Dashboard analitik", en: "Analytics dashboards" } },
    { value: 2,   suffix: "",  icon: "globe",  label: { id: "Negara: Indonesia & Timor-Leste", en: "Countries: Indonesia & Timor-Leste" } }
  ],

  /* ======================================================= WEBGIS SHOWCASE == */
  webgis: [
    {
      id: "ainaro",
      title: "Ainaro-Belulik GeoLandscape",
      client: { id: "Program lanskap pertanian · Timor-Leste", en: "Agricultural landscape program · Timor-Leste" },
      via: "PT Total Geo Survey",
      year: "2026",
      cover: "assets/img/screenshots/ainaro.webp",
      short: {
        id: "WebGIS 3D tiga bahasa untuk menelusuri pola banjir di lahan pertanian dan jaringan irigasi.",
        en: "Trilingual 3D WebGIS for tracing flood patterns across farmland and irrigation networks."
      },
      tools: ["Next.js", "TypeScript", "MapLibre GL JS", "Zustand", "Turf.js", "proj4", "GDAL", "Cloudflare R2", "Vercel"],
      summary: {
        id: "WebGIS lanskap untuk mendukung eksplorasi terrain, hidrologi, jaringan irigasi, dan tutupan lahan dalam satu antarmuka browser. Aplikasi menyajikan orthophoto dan DTM sebagai layanan peta web, dilengkapi visualisasi terrain 3D, pengukuran geometri, serta analisis profil.",
        en: "A landscape WebGIS for exploring terrain, hydrology, irrigation networks, and land cover in one browser-based interface. It serves orthophotos and DTM as web map layers, with 3D terrain visualization, geometry measurement, and profile analysis."
      },
      contribution: {
        id: "Mengembangkan aplikasi WebGIS menggunakan Next.js, TypeScript, dan MapLibre GL JS; mengintegrasikan layer raster dan vektor; serta membangun interaksi peta untuk eksplorasi data, pengukuran, identifikasi atribut, dan analisis profil.",
        en: "Developed the WebGIS application with Next.js, TypeScript, and MapLibre GL JS; integrated raster and vector layers; and implemented map interactions for data exploration, measurement, attribute identification, and profile analysis."
      },
      mechanisms: [
        { id: "Data SHP dan GeoTIFF pada sistem koordinat UTM 51S disiapkan sebagai sumber data spasial.", en: "SHP and GeoTIFF data in UTM Zone 51S are prepared as spatial data sources." },
        { id: "GDAL digunakan untuk pemrosesan raster dan penyusunan tile XYZ serta data kontur.", en: "GDAL is used for raster processing and preparation of XYZ tiles and contour data." },
        { id: "Tile dan aset geospasial disimpan di Cloudflare R2 dan disajikan melalui Cloudflare Workers.", en: "Geospatial tiles and assets are stored in Cloudflare R2 and delivered through Cloudflare Workers." },
        { id: "MapLibre GL JS menangani visualisasi layer peta dan terrain 3D di browser.", en: "MapLibre GL JS handles map-layer visualization and 3D terrain rendering in the browser." },
        { id: "Turf.js dan proj4 mendukung operasi geometri serta penanganan koordinat untuk alat analisis spasial.", en: "Turf.js and proj4 support geometry operations and coordinate handling for spatial analysis tools." },
        { id: "Zustand mengelola state antarmuka dan interaksi aplikasi.", en: "Zustand manages application interface state and interactions." }
      ],
      features: [
        { id: "Terrain 3D dari DTM 3 m dan orthophoto XYZ hasil olahan GDAL", en: "3D terrain from a 3 m DTM and GDAL-generated XYZ orthophoto tiles" },
        { id: "Ukur jarak, luas, dan dimensi presisi (oriented minimum bounding rectangle) di UTM 51S", en: "Precise distance, area, and dimension measurement (oriented minimum bounding rectangle) in UTM 51S" },
        { id: "Profil elevasi dan profil memanjang saluran irigasi", en: "Elevation profile and longitudinal irrigation-canal profile" },
        { id: "Identify atribut lintas layer", en: "Cross-layer attribute Identify tool" },
        { id: "Antarmuka tiga bahasa: Indonesia, Inggris, Portugis", en: "Trilingual interface: Indonesian, English, Portuguese" }
      ],
      architecture: {
        id: "SHP/GeoTIFF (UTM 51S) → GDAL (XYZ tiles, kontur) → Cloudflare R2 via Workers → Next.js + MapLibre di Vercel",
        en: "SHP/GeoTIFF (UTM 51S) → GDAL (XYZ tiles, contours) → Cloudflare R2 via Workers → Next.js + MapLibre on Vercel"
      },
      // Aplikasi internal: tidak menampilkan tautan live demo pada portofolio publik.
      links: [],
      // Tambahkan screenshot aplikasi yang telah mendapat izin publikasi ke folder assets/img/screenshots/.
      evidence: []
    },
    
{
  id: "dppt",
  title: "DPPT Bojonegoro",
  client: {
    id: "Dinas PUBMPR Kabupaten Bojonegoro",
    en: "Public Works Agency, Bojonegoro Regency"
  },
  via: "PT Total Geo Survey",
  year: "2026",
  confidential: true,

  cover: "assets/img/screenshots/dppt.webp",

  short: {
    id: "WebGIS pengelolaan 672 bidang tanah terdampak trase Jalan Lingkar Selatan Bojonegoro sepanjang ±19 km.",
    en: "WebGIS for managing 672 land parcels affected by the ±19 km Bojonegoro Southern Ring Road alignment."
  },

  tools: [
    "Next.js 15",
    "TypeScript",
    "React",
    "MapLibre GL JS",
    "PostgreSQL",
    "PostGIS",
    "Supabase",
    "Auth.js v5",
    "Zod",
    "Cloudflare R2",
    "GDAL",
    "Vercel"
  ],

  summary: {
    id: "Sistem informasi geospasial untuk mendukung inventarisasi, pemutakhiran, dan verifikasi bidang tanah yang terdampak rencana pembangunan Jalan Lingkar Selatan Kabupaten Bojonegoro. Sistem mengintegrasikan geometri bidang, atribut administrasi pertanahan, data survei, orthophoto, dan model elevasi dalam satu aplikasi berbasis web.",
    en: "A geospatial information system supporting the inventory, updating, and verification of land parcels affected by the planned Bojonegoro Southern Ring Road. It integrates parcel geometries, land-administration attributes, survey records, orthophotos, and elevation data in one web application."
  },

  features: [
    {
      id: "Manajemen data bidang: pengelolaan geometri dan atribut administrasi meliputi kepemilikan, hak atas tanah, penggunaan lahan, bangunan, survei, verifikasi, dan lampiran.",
      en: "Parcel data management: geometry and administrative attributes covering ownership, land rights, land use, buildings, surveys, verification, and attachments."
    },
    {
      id: "Spatial database: integrasi PostgreSQL dan PostGIS untuk menyimpan serta mengelola data geometri bidang dan atributnya.",
      en: "Spatial database: PostgreSQL and PostGIS integration for storing and managing parcel geometries and their attributes."
    },
    {
      id: "Interactive mapping: visualisasi bidang tanah dan layer pendukung menggunakan MapLibre GL JS.",
      en: "Interactive mapping: visualization of land parcels and supporting layers using MapLibre GL JS."
    },
    {
      id: "Raster processing: pengolahan orthophoto ECW dan DTM menggunakan GDAL menjadi XYZ tiles multi-zoom.",
      en: "Raster processing: GDAL processing of ECW orthophotos and DTM into multi-zoom XYZ tiles."
    },
    {
      id: "Terrain visualization: penyajian orthophoto, DTM, kontur, dan tutupan lahan untuk memahami kondisi spasial sepanjang trase.",
      en: "Terrain visualization: orthophoto, DTM, contours, and land-cover layers to explore spatial conditions along the road alignment."
    },
    {
      id: "Role-based authentication: pengaturan akses pengguna untuk peran pendata, pelihat, dan pengembang menggunakan Auth.js.",
      en: "Role-based authentication: user access management for data-entry, viewer, and developer roles using Auth.js."
    },
    {
      id: "Document management: penyimpanan foto dan lampiran pendukung melalui Cloudflare R2.",
      en: "Document management: storage of supporting photographs and attachments through Cloudflare R2."
    }
  ],

  architecture: {
    id: "Data SHP (UTM 49S) → PostgreSQL / PostGIS (Supabase) → Next.js API & Auth.js → MapLibre GL JS. Orthophoto ECW / DTM → GDAL → XYZ tiles → Cloudflare R2 → WebGIS → Vercel.",
    en: "SHP data (UTM Zone 49S) → PostgreSQL / PostGIS (Supabase) → Next.js API & Auth.js → MapLibre GL JS. ECW orthophoto / DTM → GDAL → XYZ tiles → Cloudflare R2 → WebGIS → Vercel."
  },

  links: [],

  evidence: [
    {
      kind: "image",
      src: "assets/img/screenshots/dppt-01-overview.webp",
      label: {
        id: "01 · Tampilan utama dan persebaran bidang tanah",
        en: "01 · Main interface and land parcel distribution"
      }
    },
    {
      kind: "image",
      src: "assets/img/screenshots/dppt-02-orthophoto.webp",
      label: {
        id: "02 · Integrasi orthophoto dan layer spasial",
        en: "02 · Orthophoto and spatial layer integration"
      }
    },
    {
      kind: "image",
      src: "assets/img/screenshots/dppt-03-terrain.webp",
      label: {
        id: "03 · Visualisasi terrain dan elevasi",
        en: "03 · Terrain and elevation visualization"
      }
    },
    {
      kind: "image",
      src: "assets/img/screenshots/dppt-04-attribute.webp",
      label: {
        id: "04 · Informasi atribut bidang tanah",
        en: "04 · Land parcel attribute information"
      }
    },
    {
      kind: "image",
      src: "assets/img/screenshots/dppt-05-verification.webp",
      label: {
        id: "05 · Pengelolaan survei dan verifikasi",
        en: "05 · Survey and verification management"
      }
    },
    {
      kind: "image",
      src: "assets/img/screenshots/dppt-06-access.webp",
      label: {
        id: "06 · Manajemen akses pengguna",
        en: "06 · User access management"
      }
    }
  ]
},

    
{
  id: "caraulun",
  title: "Caraulun–Suai Landscape Explorer",

  client: {
    id: "Timor-Leste",
    en: "Timor-Leste"
  },

  via: "PT Total Geo Survey",
  year: "2026",

  cover: "assets/img/screenshots/caraulun.webp",

  short: {
    id: "Geospatial Intelligence Platform untuk eksplorasi data spasial, katalog layer, terrain, dan analisis kawasan Caraulun–Suai.",
    en: "A Geospatial Intelligence Platform for spatial data exploration, layer cataloging, terrain, and landscape analysis in Caraulun–Suai."
  },

  tools: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "MapLibre GL JS",
    "PMTiles",
    "Zustand 5",
    "TanStack Query 5",
    "Turf.js 7",
    "proj4",
    "Tailwind CSS 4",
    "Radix UI",
    "Lucide",
    "Vercel"
  ],

  summary: {
    id: "Caraulun–Suai Landscape Explorer merupakan platform Sistem Informasi Geospasial 2D dan 3D untuk kawasan Caraulun–Suai, Timor-Leste. Aplikasi dirancang dengan pendekatan map-first untuk menyatukan eksplorasi peta, katalog data, pengelolaan layer, informasi elevasi, dan perangkat analisis spasial dalam satu antarmuka. Arsitektur sistem dikembangkan secara modular agar dataset baru dapat diintegrasikan melalui konfigurasi katalog dan metadata tanpa mengubah keseluruhan struktur aplikasi.",
    en: "Caraulun–Suai Landscape Explorer is a 2D and 3D Geospatial Information System for the Caraulun–Suai region of Timor-Leste. Designed with a map-first approach, the platform brings together map exploration, data cataloging, layer management, elevation information, and spatial analysis tools in one interface. Its modular architecture allows new datasets to be integrated through catalog and metadata configuration without restructuring the entire application."
  },

  features: [
    {
      id: "Map-first workspace: antarmuka peta sebagai ruang kerja utama dengan navigasi modul, panel kontekstual, dan kontrol tampilan.",
      en: "Map-first workspace: a primary mapping workspace with module navigation, contextual panels, and view controls."
    },
    {
      id: "Layer management: pengelolaan visibilitas dan konfigurasi layer melalui definisi layer terpusat.",
      en: "Layer management: visibility and layer configuration managed through centralized layer definitions."
    },
    {
      id: "Data catalog: katalog dataset dengan status pending, processing, dan available untuk mengontrol kesiapan serta penayangan data.",
      en: "Data catalog: dataset catalog with pending, processing, and available states to control data readiness and rendering."
    },
    {
      id: "Basemap gallery: pemilihan peta dasar melalui panel galeri basemap.",
      en: "Basemap gallery: base-map selection through a dedicated basemap gallery."
    },
    {
      id: "Terrain and elevation: modul eksplorasi elevasi, pengaturan terrain, serta komponen profil elevasi.",
      en: "Terrain and elevation: elevation exploration, terrain controls, and elevation-profile components."
    },
    {
      id: "Spatial analysis: struktur modul untuk buffer, overlay, dan proximity analysis menggunakan pendekatan operasi geometri.",
      en: "Spatial analysis: modular structure for buffer, overlay, and proximity analysis using geometry operations."
    },
    {
      id: "Coordinate handling: pengaturan sistem koordinat wilayah dan transformasi koordinat menggunakan proj4.",
      en: "Coordinate handling: regional coordinate-system configuration and coordinate transformation using proj4."
    },
    {
      id: "Multilingual interface: dukungan bahasa Indonesia, Inggris, dan Portugis dengan pergantian bahasa tanpa reload.",
      en: "Multilingual interface: Indonesian, English, and Portuguese with language switching without page reload."
    },
    {
      id: "Metadata explorer: struktur informasi metadata untuk menelusuri sumber, CRS, resolusi, metode, dan kualitas dataset.",
      en: "Metadata explorer: metadata structure for tracing dataset sources, CRS, resolution, methods, and quality."
    }
  ],

  architecture: {
    id: "GeoJSON / PMTiles / Raster → Cloudflare R2 → Next.js 16 + TypeScript → MapLibre GL JS → WebGIS. Katalog dan konfigurasi layer dikelola melalui modul terpusat; Zustand mengelola state peta, layer, dan antarmuka.",
    en: "GeoJSON / PMTiles / Raster → Cloudflare R2 → Next.js 16 + TypeScript → MapLibre GL JS → WebGIS. Catalog and layer configurations are managed through centralized modules; Zustand manages map, layer, and interface state."
  },

  links: [],

  evidence: []
},

    {
      id: "sibangjo",
      title: "SIBANGJO",
      client: { id: "DPUPKP Kota Yogyakarta", en: "DPUPKP, Yogyakarta City" },
      via: "PT Total Geo Survey",
      year: "2026",
      cover: "assets/img/screenshots/sibangjo.webp",
      short: {
        id: "Redesain WebGIS bangunan kota dengan pencarian, filter dinamis, dan dashboard statistik.",
        en: "City building WebGIS redesign with search, dynamic filters, and statistical dashboards."
      },
      tools: ["Leaflet JS", "JavaScript", "GeoJSON", "HTML/CSS", "GitHub Pages"],
      summary: {
        id: "Sistem Informasi Bangunan Jogja dirancang ulang menjadi WebGIS ringan yang mudah dipakai staf dinas, tanpa mengubah skema data milik klien.",
        en: "Yogyakarta's building information system redesigned as a lightweight WebGIS that agency staff can use easily, without changing the client's data schema."
      },
      features: [
        { id: "Pencarian interaktif dan filter dinamis", en: "Interactive search and dynamic filters" },
        { id: "Dashboard statistik dan narasi analitik otomatis", en: "Statistical dashboards and automated analytical narratives" },
        { id: "Visualisasi tematik bangunan", en: "Thematic building visualization" }
      ],
      links: [],
      evidence: []
    },
    {
      id: "lintas",
      title: "LINTAS",
      client: { id: "DPUPKP Kota Yogyakarta", en: "DPUPKP, Yogyakarta City" },
      via: "PT Total Geo Survey",
      year: "2025",
      cover: "assets/img/dashboard/lintas.webp",
      short: {
        id: "Visualisasi 3D enam jembatan beserta data asetnya dengan CesiumJS.",
        en: "3D visualization of six bridges and their asset data with CesiumJS."
      },
      tools: ["CesiumJS", "JavaScript", "PHP", "MySQL"],
      summary: {
        id: "Layanan Informasi Jembatan Kota Yogyakarta. Saya memperbarui data spasial dan menulis skrip frontend CesiumJS untuk menampilkan model 3D jembatan berdampingan dengan informasi asetnya.",
        en: "Yogyakarta City's bridge information service. I updated its spatial data and wrote CesiumJS frontend scripts to display 3D bridge models alongside asset information."
      },
      features: [],
      links: [],
      evidence: [ { kind: "image", src: "assets/img/dashboard/lintas.webp", label: { id: "Visualisasi 3D jembatan", en: "3D bridge visualization" } } ]
    },
    {
      id: "sitijo",
      title: "SITIJO",
      client: { id: "DPUPKP Kota Yogyakarta", en: "DPUPKP, Yogyakarta City" },
      via: "PT Total Geo Survey",
      year: "2025",
      cover: "assets/img/dashboard/sitijo.webp",
      short: {
        id: "WebGIS 11 layer infrastruktur kota, dari desain basis data hingga hosting produksi.",
        en: "11-layer urban infrastructure WebGIS, from database design to production hosting."
      },
      tools: ["Leaflet JS", "PHP", "MySQL", "JavaScript", "Bootstrap"],
      summary: {
        id: "Platform untuk mengelola dan memvisualisasikan jalan, bangunan, halte, drainase, fiber optik, air limbah, listrik, dan air bersih. Saya mengerjakan frontend, backend, basis data, dan deployment.",
        en: "A platform to manage and visualize roads, buildings, bus shelters, drainage, fiber optics, wastewater, electricity, and water supply. I built the frontend, backend, database, and deployment."
      },
      features: [],
      links: [],
      evidence: [ { kind: "image", src: "assets/img/dashboard/sitijo.webp", label: { id: "Tampilan peta SITIJO", en: "SITIJO map view" } } ]
    },
    {
      id: "national",
      title: { id: "WebGIS Nasional Konektivitas & Demokrasi", en: "National Connectivity & Democracy WebGIS" },
      client: { id: "Kemenko Polkam RI", en: "Coordinating Ministry for Political & Security Affairs" },
      year: "2026",
      cover: "assets/img/dashboard/idicoverage.webp",
      short: {
        id: "Integrasi IDI, menara BTS, dan cakupan sinyal 2G–5G, terhubung ke Satu Data Indonesia.",
        en: "Integrates the Democracy Index, BTS towers, and 2G–5G coverage, linked to Satu Data Indonesia."
      },
      tools: ["PostgreSQL", "PostGIS", "PHP", "Leaflet JS", "QGIS"],
      summary: {
        id: "WebGIS untuk menganalisis hubungan konektivitas digital dan perkembangan demokrasi di seluruh Indonesia, terhubung dengan platform Satu Data Indonesia dan Geoportal kementerian.",
        en: "A WebGIS for analyzing digital connectivity alongside democratic development across Indonesia, connected to the Satu Data Indonesia platform and the ministry Geoportal."
      },
      features: [],
      links: [],
      evidence: [ { kind: "image", src: "assets/img/dashboard/idicoverage.webp", label: { id: "IDI + BTS + cakupan sinyal", en: "IDI + BTS + signal coverage" } } ]
    },
    {
      id: "siakna",
      academic: true,
      title: "SIAKNA",
      client: { id: "Skripsi · PT KAI Stasiun Solo Balapan", en: "Undergraduate thesis · PT KAI Solo Balapan" },
      year: "2025",
      cover: "assets/img/dashboard/siakna.webp",
      short: {
        id: "Sistem informasi aset komersial non-angkutan dengan CRUD, pencarian, dan promosi sewa.",
        en: "Non-transport commercial asset system with CRUD, search, and leasing promotion."
      },
      tools: ["Leaflet JS", "PHP", "MySQL", "JavaScript", "QGIS"],
      summary: {
        id: "WebGIS full-stack untuk mengelola dan memvisualisasikan aset komersial non-angkutan PT KAI di Stasiun Solo Balapan, menggabungkan data spasial hasil survei dan data atribut.",
        en: "A full-stack WebGIS to manage and visualize PT KAI's non-transport commercial assets at Solo Balapan Station, combining surveyed spatial data with attribute data."
      },
      features: [],
      links: [],
      evidence: [ { kind: "image", src: "assets/img/dashboard/siakna.webp", label: { id: "Peta dan info aset", en: "Map and asset info" } } ]
    },
    {
      id: "mejing",
      academic: true,
      title: { id: "WebGIS Desa Wisata Mejing", en: "Mejing Tourism Village WebGIS" },
      client: { id: "KKN-PPM UGM", en: "KKN-PPM UGM (community service)" },
      cover: "assets/img/dashboard/mejing.webp",
      short: {
        id: "Prototipe WebGIS 2D dan model 3D untuk master plan desa wisata.",
        en: "2D WebGIS and 3D model prototype for a tourism-village master plan."
      },
      tools: ["Leaflet JS", "PHP", "JavaScript", "SketchUp", "QGIS"],
      summary: {
        id: "Prototipe yang menggabungkan data geospasial 2D dengan model 3D untuk perencanaan dan diseminasi informasi desa wisata.",
        en: "A prototype combining 2D geospatial data with 3D models for tourism-village planning and information sharing."
      },
      features: [],
      links: [],
      evidence: [ { kind: "image", src: "assets/img/dashboard/mejing.webp", label: { id: "Prototipe WebGIS", en: "WebGIS prototype" } } ]
    }
  ],

  /* ================================================================ PETA ===== */
  /* Setiap peta tampil sebagai thumbnail sendiri. cat = id kategori di mapCategories. */
  mapCategories: [
    { id: "kai", label: { id: "Aset Perkeretaapian", en: "Railway Assets" },
      note: { id: "PT KAI: 523 lembar peta aset (DAOP 7.1 Madiun & DAOP 6.4 Magelang) dan survei GNSS batas aset di 4 stasiun DAOP 6.", en: "PT KAI: 523 asset map sheets (DAOP 7.1 Madiun & DAOP 6.4 Magelang) and GNSS boundary surveys at 4 DAOP 6 stations." } },
    { id: "nasional", label: { id: "Tematik Nasional", en: "National Thematic" },
      note: { id: "Kemenko Polkam: 50 visualisasi tematik untuk analisis kebijakan.", en: "Kemenko Polkam: 50 thematic visuals for policy analysis." } },
    { id: "analisis", label: { id: "Analisis Spasial", en: "Spatial Analysis" },
      note: { id: "Mitigasi bencana, pemilihan lokasi, dan perencanaan wilayah (QGIS, ArcGIS).", en: "Hazard mitigation, site selection, and regional planning (QGIS, ArcGIS)." } },
    { id: "terestris", label: { id: "Survei Terestris", en: "Terrestrial Survey" },
      note: { id: "Desain jalan dan topografi (QGIS, AutoCAD Civil 3D).", en: "Road design and topography (QGIS, AutoCAD Civil 3D)." } },
    { id: "tambang", label: { id: "Tambang", en: "Mining" },
      note: { id: "Eksplorasi dan perencanaan tambang (Surpac).", en: "Mine exploration and planning (Surpac)." } },
    { id: "hidrografi", label: { id: "Hidrografi", en: "Hydrography" },
      note: { id: "Peta batimetri hasil survei hidrografi (QGIS).", en: "Bathymetric maps from hydrographic surveys (QGIS)." } }
  ],
  maps: [
    { cat: "kai", src: "assets/img/maps/kna.webp", org: "PT KAI", title: { id: "Peta tematik aset rel", en: "Railway asset thematic map" } },
    { cat: "kai", src: "assets/img/maps/klaten.webp", org: "PT KAI DAOP 6", title: { id: "Georeferensi Grondkaart", en: "Grondkaart georeferencing" } },
    { cat: "nasional", src: "assets/img/maps/idi.webp", org: "Kemenko Polkam RI", title: { id: "Peta tematik Indeks Demokrasi Indonesia", en: "Indonesian Democracy Index thematic map" } },
    { cat: "nasional", src: "assets/img/maps/konflik.webp", org: "Kemenko Polkam RI", title: { id: "Peta konflik sosial", en: "Social conflict map" } },
    { cat: "analisis", src: "assets/img/maps/risiko.webp", title: { id: "Risiko kebakaran hutan, Kabupaten Bogor", en: "Forest fire risk, Bogor Regency" } },
    { cat: "analisis", src: "assets/img/maps/bahaya.webp", title: { id: "Bahaya tanah longsor, Kecamatan Bandungan", en: "Landslide hazard, Bandungan District" } },
    { cat: "analisis", src: "assets/img/maps/bendungan.webp", title: { id: "Lokasi alternatif pembangunan bendungan", en: "Alternative dam site selection" } },
    { cat: "analisis", src: "assets/img/maps/lahan.webp", title: { id: "Penutup dan penggunaan lahan, Kalurahan Wonolelo", en: "Land cover and land use, Wonolelo Village" } },
    { cat: "analisis", src: "assets/img/maps/sarana.webp", title: { id: "Sarana dan prasarana, Kalurahan Wonolelo", en: "Public facilities, Wonolelo Village" } },
    { cat: "analisis", src: "assets/img/maps/citra.webp", title: { id: "Peta citra, Kalurahan Wonolelo", en: "Imagery map, Wonolelo Village" } },
    { cat: "analisis", src: "assets/img/maps/mejing.webp", title: { id: "Rencana pengembangan wisata Dusun Mejing", en: "Tourism development plan, Mejing Hamlet" } },
    { cat: "terestris", src: "assets/img/maps/horizontal.webp", title: { id: "Desain lengkung horizontal jalan", en: "Horizontal road alignment" } },
    { cat: "terestris", src: "assets/img/maps/vertikal.webp", title: { id: "Desain lengkung vertikal overpass", en: "Vertical overpass alignment" } },
    { cat: "terestris", src: "assets/img/maps/topografi.webp", title: { id: "Peta topografi", en: "Topographic map" } },
    { cat: "tambang", src: "assets/img/maps/sebaran.webp", title: { id: "Sebaran titik bor", en: "Drillhole distribution" } },
    { cat: "tambang", src: "assets/img/maps/jalan.webp", title: { id: "Rencana jalan tambang", en: "Mine haul road plan" } },
    { cat: "tambang", src: "assets/img/maps/floor.webp", title: { id: "Kontur struktur floor seam A", en: "Floor structure contour, seam A" } },
    { cat: "tambang", src: "assets/img/maps/roof.webp", title: { id: "Kontur struktur roof seam A", en: "Roof structure contour, seam A" } },
    { cat: "hidrografi", src: "assets/img/maps/sermo.webp", title: { id: "Batimetri Waduk Sermo, Kulon Progo", en: "Sermo Reservoir bathymetry, Kulon Progo" } },
    { cat: "hidrografi", src: "assets/img/maps/pelabuhan.webp", title: { id: "Batimetri Pelabuhan Cigading, Serang", en: "Cigading Port bathymetry, Serang" } }
  ],

  /* ===================================================== DATA ANALYST ======= */
  /* Setiap dashboard/dokumen tampil sebagai thumbnail sendiri.
     tableau (opsional): isi URL Tableau Public, tombolnya muncul di tampilan besar. */
  dashCategories: [
    { id: "kebijakan", label: { id: "Dashboard Kebijakan", en: "Policy Dashboards" },
      note: { id: "Kemenko Polkam: 19 dashboard Tableau dan 1 Power BI. Data dibersihkan, divalidasi, dan diintegrasikan sebelum divisualisasikan.", en: "Kemenko Polkam: 19 Tableau and 1 Power BI dashboards. Data cleaned, validated, and integrated before visualization." } },
    { id: "asesmen", label: { id: "Asesmen & Aset", en: "Assessment & Assets" },
      note: { id: "Gap analysis kinerja Simpul Jaringan (IKSJIG) dan dashboard KPI aset komersial PT KAI.", en: "Network node performance gap analysis (IKSJIG) and a PT KAI commercial asset KPI dashboard." } },
    { id: "tatakelola", label: { id: "Tata Kelola Data", en: "Data Governance" },
      note: { id: "Paket tata kelola data Indeks Demokrasi Indonesia 2021–2025: SOP, SPD, metadata ISO 19115, dan QC/QE/QA.", en: "Indonesian Democracy Index data governance package 2021–2025: SOP, Data Product Specification, ISO 19115 metadata, and QC/QE/QA." } }
  ],
  dashboards: [
    { cat: "kebijakan", src: "assets/img/dashboard/ikkepp.webp", org: "Kemenko Polkam RI", tableau: "", title: { id: "Indeks Kepatuhan Kode Etik Penyelenggaraan Pemilu (IKKEPP), 2024", en: "Election Organizer Code of Ethics Compliance Index (IKKEPP), 2024" } },
    { cat: "kebijakan", src: "assets/img/dashboard/bts.webp", org: "Kemenko Polkam RI", tableau: "", title: { id: "Infrastruktur telekomunikasi daerah (jumlah BTS), 2025", en: "Regional telecom infrastructure (BTS count), 2025" } },
    { cat: "kebijakan", src: "assets/img/dashboard/coverage.webp", org: "Kemenko Polkam RI", tableau: "", title: { id: "Cakupan sinyal di Indonesia, 2023–2025", en: "Signal coverage in Indonesia, 2023–2025" } },
    { cat: "kebijakan", src: "assets/img/dashboard/idi.webp", org: "Kemenko Polkam RI", tableau: "", title: { id: "Indeks Demokrasi Indonesia, 2021–2025", en: "Indonesian Democracy Index, 2021–2025" } },
    { cat: "kebijakan", src: "assets/img/dashboard/ikp.webp", org: "Kemenko Polkam RI", tableau: "", title: { id: "Indeks Kerawanan Pemilu (IKP), 2024", en: "Election Vulnerability Index (IKP), 2024" } },
    { cat: "kebijakan", src: "assets/img/dashboard/skt.webp", org: "Kemenko Polkam RI", tableau: "", title: { id: "Organisasi masyarakat ber-SKT, 2024", en: "Registered community organizations (SKT), 2024" } },
    { cat: "kebijakan", src: "assets/img/dashboard/prov.webp", org: "Kemenko Polkam RI", tableau: "", title: { id: "Indikator daerah per provinsi, 2022", en: "Regional indicators by province, 2022" } },
    { cat: "kebijakan", src: "assets/img/dashboard/rekomendasi2224.webp", org: "Kemenko Polkam RI", tableau: "", title: { id: "Rekapitulasi rekomendasi kebijakan, 2022–2024", en: "Policy recommendation recap, 2022–2024" } },
    { cat: "kebijakan", src: "assets/img/dashboard/rekomendasi25.webp", org: "Kemenko Polkam RI", tableau: "", title: { id: "Rekapitulasi rekomendasi kebijakan, 2025", en: "Policy recommendation recap, 2025" } },
    { cat: "kebijakan", src: "assets/img/dashboard/anggaran26.webp", org: "Kemenko Polkam RI", tableau: "", title: { id: "Anggaran layanan sarana & prasarana internal, 2026", en: "Internal facilities service budget, 2026" } },
    { cat: "asesmen", src: "assets/img/dashboard/iksjig.webp", org: "Kemenko Polkam RI", title: { id: "Asesmen kinerja Simpul Jaringan Informasi Geospasial (IKSJIG)", en: "Geospatial Network Node performance assessment (IKSJIG)" } },
    { cat: "asesmen", src: "assets/img/dashboard/solo.webp", org: "PT KAI · Solo Balapan", title: { id: "Dashboard aset komersial non-angkutan", en: "Non-transport commercial asset dashboard" } },
    { cat: "tatakelola", src: "assets/img/docs/sop.webp", org: "Kemenko Polkam RI", title: { id: "Standar Operasional Prosedur", en: "Standard Operating Procedure" } },
    { cat: "tatakelola", src: "assets/img/docs/spd.webp", org: "Kemenko Polkam RI", title: { id: "Spesifikasi Produk Data", en: "Data Product Specification" } },
    { cat: "tatakelola", src: "assets/img/docs/metadata.webp", org: "Kemenko Polkam RI", title: { id: "Metadata ISO 19115", en: "ISO 19115 metadata" } },
    { cat: "tatakelola", src: "assets/img/docs/qc.webp", org: "Kemenko Polkam RI", title: { id: "Quality Control (QC)", en: "Quality Control (QC)" } },
    { cat: "tatakelola", src: "assets/img/docs/qe.webp", org: "Kemenko Polkam RI", title: { id: "Quality Evaluation (QE)", en: "Quality Evaluation (QE)" } },
    { cat: "tatakelola", src: "assets/img/docs/qa.webp", org: "Kemenko Polkam RI", title: { id: "Quality Assurance (QA)", en: "Quality Assurance (QA)" } }
  ],

  /* ============================================================ PENGALAMAN == */
  experience: [
    {
      org: "PT Total Geo Survey", location: "Yogyakarta",
      role: { id: "Full-Stack WebGIS Developer", en: "Full-Stack WebGIS Developer" },
      period: { id: "Agu 2026 – Sekarang · Sep–Des 2025", en: "Aug 2026 – Present · Sep–Dec 2025" },
      short: {
        id: "WebGIS untuk DPUPKP Kota Yogyakarta, Dinas PUBMPR Bojonegoro, dan dua program lanskap di Timor-Leste.",
        en: "WebGIS for Yogyakarta City, Bojonegoro Regency, and two landscape programs in Timor-Leste."
      },
      points: [
        { id: "DPPT Bojonegoro: 672 bidang tanah, PostGIS di Supabase, login berbasis peran, deploy Vercel.", en: "DPPT Bojonegoro: 672 land parcels, PostGIS on Supabase, role-based sign-in, Vercel deployment." },
        { id: "Ainaro-Belulik dan Caraulun–Suai (Timor-Leste): WebGIS 3D dengan Next.js dan MapLibre.", en: "Ainaro-Belulik and Caraulun–Suai (Timor-Leste): 3D WebGIS with Next.js and MapLibre." },
        { id: "Olah orthophoto ECW dan DTM besar dengan GDAL menjadi XYZ tiles multi-zoom.", en: "Processed large ECW orthophotos and DTM with GDAL into multi-zoom XYZ tiles." },
        { id: "SIBANGJO, SITIJO, dan LINTAS untuk DPUPKP Kota Yogyakarta.", en: "SIBANGJO, SITIJO, and LINTAS for DPUPKP Yogyakarta City." }
      ]
    },
    {
      org: "PT Kereta Api Indonesia (Persero)", location: "Remote",
      role: { id: "Geospatial Data Processing Specialist (Freelance)", en: "Geospatial Data Processing Specialist (Freelance)" },
      period: { id: "Sep 2025 – Nov 2026", en: "Sep 2025 – Nov 2026" },
      short: {
        id: "523 lembar peta tematik aset rel untuk DAOP 7.1 Madiun dan DAOP 6.4 Magelang.",
        en: "523 railway asset map sheets for DAOP 7.1 Madiun and DAOP 6.4 Magelang."
      },
      points: [
        { id: "DAOP 7.1 Madiun: 473 lembar di 14 kecamatan (jalur Madiun–Slahung).", en: "DAOP 7.1 Madiun: 473 sheets across 14 subdistricts (Madiun–Slahung line)." },
        { id: "DAOP 6.4 Magelang: 50 lembar di 9 area.", en: "DAOP 6.4 Magelang: 50 sheets across 9 areas." },
        { id: "Standardisasi layout, rekap Excel, dan penyusunan buku hasil pemetaan.", en: "Standardized layouts, Excel recaps, and compiled mapping books." }
      ]
    },
    {
      org: "Kemenko Polkam RI", location: "Jakarta",
      role: { id: "Surveyor Pemetaan / Data Analyst (Magang)", en: "Mapping Surveyor / Data Analyst (Internship)" },
      period: { id: "Des 2025 – Jun 2026", en: "Dec 2025 – Jun 2026" },
      short: {
        id: "WebGIS nasional, 20 dashboard, 50 visualisasi tematik, dan tata kelola data IDI.",
        en: "National WebGIS, 20 dashboards, 50 thematic visuals, and IDI data governance."
      },
      points: [
        { id: "WebGIS nasional IDI, BTS, dan cakupan sinyal 2G–5G, terhubung ke Satu Data Indonesia.", en: "National WebGIS for IDI, BTS, and 2G–5G coverage, linked to Satu Data Indonesia." },
        { id: "SOP, SPD, metadata, dan QC/QE/QA untuk data IDI 2021–2025.", en: "SOP, Data Product Specification, metadata, and QC/QE/QA for IDI data 2021–2025." },
        { id: "19 dashboard Tableau, 1 Power BI, dan 3 laporan insight berbasis data.", en: "19 Tableau dashboards, 1 Power BI dashboard, and 3 data-driven insight reports." }
      ]
    },
    {
      org: "PT KAI DAOP 6 Yogyakarta", location: "Yogyakarta",
      role: { id: "Geodetic Engineer (Magang)", en: "Geodetic Engineer (Internship)" },
      period: { id: "Jan – Mar 2025", en: "Jan – Mar 2025" },
      short: {
        id: "Survei GNSS batas aset di 4 stasiun dan georeferensi Grondkaart historis.",
        en: "GNSS asset boundary surveys at 4 stations and historical Grondkaart georeferencing."
      },
      points: []
    },
    {
      org: "ATR/BPN Kabupaten Klaten", location: "Klaten",
      role: { id: "Asisten Digitalisasi Dokumen (Magang)", en: "Document Digitization Assistant (Internship)" },
      period: { id: "Jan 2023", en: "Jan 2023" },
      short: {
        id: "Digitalisasi dan validasi dokumen sertifikat tanah.",
        en: "Digitized and validated land certificate documents."
      },
      points: []
    }
  ],

  /* ================================================================ SKILLS == */
  skills: [
    { group: { id: "WebGIS & Frontend", en: "WebGIS & Frontend" },
      items: ["Next.js", "React", "TypeScript", "JavaScript", "MapLibre GL JS", "CesiumJS", "Leaflet JS", "Zustand", "Tailwind CSS"] },
    { group: { id: "Backend & Basis Data Spasial", en: "Backend & Spatial Database" },
      items: ["PostgreSQL/PostGIS", "Supabase", "MySQL", "PHP", "REST API", "Auth.js", "GeoServer", "SQL"] },
    { group: { id: "Cloud & Deployment", en: "Cloud & Deployment" },
      items: ["Vercel", "Cloudflare R2 & Workers", "Git & GitHub", "GitHub Pages"] },
    { group: { id: "Pemrosesan Geospasial", en: "Geospatial Processing" },
      items: ["QGIS", "ArcGIS", "GDAL", "Python", "GeoPandas", "Rasterio", "Google Earth Engine", "AutoCAD"] },
    { group: { id: "Survei Geodesi", en: "Geodetic Surveying" },
      items: ["GNSS/RTK", "Total Station", "Waterpass", "Survei kadastral", "Georeferensi Grondkaart"] },
    { group: { id: "Data & Tata Kelola", en: "Data & Governance" },
      items: ["Tableau", "Power BI", "Excel", "EDA", "SOP & SPD", "Metadata ISO 19115", "QC/QA/QE"] }
  ],

  /* ========================================================== SERTIFIKASI == */
  certifications: [
    { name: "Data Analyst", issuer: "BNSP", year: "2026", highlight: true },
    { name: "Full-Stack Development", issuer: "Digital Talent Academy, Komdigi", year: "2026" },
    { name: "Intermediate Assistant Web Developer", issuer: "Digital Talent Academy, Komdigi", year: "2026" },
    { name: "Associate Data Scientist + Python", issuer: "Digital Talent Academy, Komdigi", year: "2026" },
    { name: "Data Scientist Supervisor", issuer: "Digital Talent Academy, Komdigi", year: "2026" },
    { name: "Fundamental of Data Analyst", issuer: "DQLab × Digital Talent Academy", year: "2026" },
    { name: "Google AI Essentials", issuer: "Google × Coursera", year: "2026" },
    { name: "Getting Started with Imagery & Remote Sensing", issuer: "Esri Training", year: "2025" }
  ]
};
