export const SOCIAL_LINKS = {
  github: "https://github.com/rifqifadill",
  linkedin: "https://www.linkedin.com/in/muhamad-rifqi-fadil-itsnain-984512320",
  instagram: "https://instagram.com/rifqiitsnain_",
  email: "mailto:rifqiitsnain7@gmail.com",
  phone: "+62 812-1033-2765",
  cvRequest: "mailto:rifqiitsnain7@gmail.com?subject=Permintaan%20Curriculum%20Vitae%20-%20Muhamad%20Rifqi%20Fadil%20Itsnain"
};

export type Language = "id" | "en";
export type Category = "ai_data" | "software_systems";

export interface ProjectDocumentFile {
  label: { id: string; en: string };
  url: string;
  meta: { id: string; en: string };
}

interface ProjectDoc {
  architecture: string;
  keyChallenges: string[];
  deliverables: string[];
  contribution: string;
  metrics?: string;
}

export interface Project {
  id: string;
  name: Record<Language, string>;
  roleSummary: Record<Language, string>;
  title: { id: string; en: string };
  category: Category;
  badge: { id: string; en: string };
  highlight: { value: Record<Language, string>; label: Record<Language, string> };
  tagline: { id: string; en: string };
  description: { id: string; en: string };
  image: string;
  imageCaption: { id: string; en: string };
  tech: string[];
  docs: ProjectDocumentFile[];
  repo?: string;
  documentation: {
    id: ProjectDoc;
    en: ProjectDoc;
  };
}

export const projectsData: Project[] = [
  {
    id: "healthauth",
    name: { id: "HealthAuth", en: "HealthAuth" },
    roleSummary: {
      id: "Ikut merancang arsitektur, mengintegrasikan pencarian dokumen, dan membangun tampilan dasbor.",
      en: "Helped design the architecture, integrate document retrieval, and build dashboard screens.",
    },
    title: {
      id: "HealthAuth: Asisten Medis AI & Pemetaan Risiko Kesehatan",
      en: "HealthAuth: Smart Healthcare Financing & Clinical Triage Support System"
    },
    category: "ai_data",
    highlight: {
      value: { id: "Finalis", en: "Finalist" },
      label: { id: "Hackathon TechnoScape 2025", en: "TechnoScape Hackathon 2025" },
    },
    badge: { id: "Finalis Hackathon TechnoScape 2025", en: "Finalist TechnoScape Hackathon 2025" },
    tagline: {
      id: "Asisten SOP Medis Berbasis RAG, Prediksi Burnout, dan Dashboard Faskes",
      en: "Medical RAG Pipeline, Risk Prediction Models & Healthcare Analytics Dashboards"
    },
    description: {
      id: "Platform AI yang dibuat bersama tim Fantastic Four untuk Hackathon Nasional TechnoScape 2025. Memadukan asisten pencarian SOP darurat berbasis RAG dengan model machine learning untuk memprediksi risiko kelelahan (burnout) tenaga kesehatan dan potensi lonjakan penyakit di faskes.",
      en: "An integrated AI health platform developed for the TechnoScape National Hackathon 2025 (Team Fantastic Four). Combines Retrieval-Augmented Generation (RAG) for emergency clinical triage with machine learning pipelines predicting healthcare worker burnout and regional disease surges."
    },
    image: "/projects/healthauth-home.png",
    imageCaption: {
      id: "Halaman Utama Aplikasi HealthAuth",
      en: "HealthAuth Application Home Page"
    },
    tech: ["Next.js 16", "Python FastAPI", "FAISS RAG", "Scikit-Learn", "Supabase", "Tailwind CSS"],
    docs: [
      {
        label: { id: "Presentasi Hackathon (PDF)", en: "Hackathon Presentation (PDF)" },
        url: "/docs/healthauth-presentation.pdf",
        meta: { id: "PDF • 13 slide", en: "PDF • 13 slides" }
      },
      {
        label: { id: "Proposal Hackathon (PDF)", en: "Hackathon Proposal (PDF)" },
        url: "/docs/healthauth-proposal.pdf",
        meta: { id: "PDF • 15 Hal", en: "PDF • 15 Pages" }
      }
    ],
    documentation: {
      id: {
        architecture: "Frontend Next.js 16 (App Router) memisahkan dashboard khusus nakes (asisten chat & catatan shift) dan pemerintah/admin (pantauan tren penyakit). Di sisi backend, Python FastAPI menjalankan pencarian vektor FAISS dari dokumen SOP resmi IGD, dipadukan dengan pipeline Scikit-Learn untuk membaca pola kelelahan kerja.",
        keyChallenges: [
          "Menjaga agar AI tidak asal mengarang jawaban medis dengan membatasi konteks hanya ke dokumen SOP resmi IGD.",
          "Menghubungkan model Random Forest prediksi burnout ke database Supabase secara langsung.",
          "Merancang dashboard dua peran yang nyaman dipakai oleh tenaga medis sekaligus pembuat kebijakan."
        ],
        deliverables: [
          "Layanan API FastAPI berbasis RAG dengan waktu pencarian di bawah 800ms.",
          "Model Random Forest untuk prediksi risiko burnout nakes dan potensi lonjakan penyakit.",
          "Dashboard web Next.js multi-role lengkap dengan sistem login Supabase."
        ],
        contribution: "Ikut merancang arsitektur sistem, mengintegrasikan database panduan medis untuk RAG, dan membangun tampilan dashboard pengguna.",
        metrics: "Finalis Nasional Hackathon TechnoScape 2025"
      },
      en: {
        architecture: "Multi-Tier Architecture: Next.js 16 App Router frontend providing segregated dashboards (dashboard-nakes for clinical assistant chat and daily shift logs, dashboard-pemerintah for regional disease trend monitoring). FastAPI backend executes in-memory FAISS vector indexing of official ER SOPs, paired with Scikit-Learn pipelines for burnout inference.",
        keyChallenges: [
          "Eliminating medical hallucinations in emergency triage via strict prompt grounding on verified SOP PDFs.",
          "Integrating Scikit-Learn Random Forest burnout classification models with Supabase relational telemetry.",
          "Engineering dual-role dashboards separating clinical staff interactions from administrative policy analytics."
        ],
        deliverables: [
          "FastAPI RAG microservice achieving sub-800ms semantic search retrieval latency.",
          "Trained Random Forest burnout prediction and disease surge forecasting pipelines.",
          "Next.js multi-role web platform with Supabase role-based security."
        ],
        contribution: "Co-architected system structure, integrated clinical RAG document retrieval pipelines, and contributed to frontend dashboard interfaces.",
        metrics: "National Finalist TechnoScape Hackathon 2025"
      }
    }
  },
  {
    id: "katup",
    name: { id: "KATUP", en: "KATUP" },
    roleSummary: {
      id: "Membangun jaringan jalan simulasi dan visualisasi koridor untuk menguji pengaturan lalu lintas adaptif.",
      en: "Built the simulated road network and corridor visualization for testing adaptive traffic control.",
    },
    title: {
      id: "KATUP: Simulasi Multi-Agen untuk Mengurai Kemacetan Kota",
      en: "KATUP: Multi-Agent Urban Traffic Bottleneck & Queue Dissipation Simulator"
    },
    category: "software_systems",
    highlight: {
      value: { id: "−40,6%", en: "−40.6%" },
      label: { id: "waktu tunggu dibanding lampu durasi tetap", en: "waiting time compared with fixed-time signals" },
    },
    badge: { id: "Proyek Rekayasa Perangkat Lunak UI (2026)", en: "UI Systems Engineering Project (2026)" },
    tagline: {
      id: "Simulasi Lalu Lintas Mikroskopik & Pengaturan Lampu Adaptif lewat Python TraCI",
      en: "Microscopic Simulation & Adaptive Signal Control Instrumented via Python TraCI"
    },
    description: {
      id: "Simulasi lalu lintas di Eclipse SUMO yang dikendalikan langsung lewat Python TraCI untuk mengurangi macet akibat penyempitan lajur galian jalan. Sistem ini meniru cara kerja katup air dengan memadukan agen pengamat antrean, pengatur lampu di simpang hulu, dan pengarah rute alternatif.",
      en: "A comprehensive microscopic traffic simulator in Eclipse SUMO instrumented via Python TraCI. Mitigates upstream bottleneck spillback caused by urban infrastructure excavations by applying a fluid hydraulic valve principle across autonomous sensing, gating, and rerouting agents."
    },
    image: "/projects/katup.png",
    imageCaption: {
      id: "Tampilan Simulasi Lalu Lintas KATUP (Koridor 2 → 1 Lajur)",
      en: "KATUP Urban Flow Microscopic Simulation Interface"
    },
    tech: ["Eclipse SUMO", "Python (TraCI)", "Multi-Agent Systems", "Netconvert", "Traffic Engineering"],
    docs: [
      {
        label: { id: "Presentasi Final (PDF)", en: "Final Presentation (PDF)" },
        url: "/docs/katup-presentation.pdf",
        meta: { id: "PDF • 32 slide", en: "PDF • 32 slides" }
      },
      {
        label: { id: "Laporan Teknis Final (Bab 1–5)", en: "Final Engineering Report (Chapters 1–5)" },
        url: "/docs/katup-engineering-report.pdf",
        meta: { id: "PDF • 41 halaman", en: "PDF • 41 pages" }
      }
    ],
    documentation: {
      id: {
        architecture: "Engine Eclipse SUMO terhubung secara real-time ke skrip Python katup_controller.py lewat soket TCP/IP TraCI. AgenPengamat membaca kepadatan kendaraan tiap detik, AgenKatup mengatur durasi lampu hijau di simpang sebelumnya agar antrean tidak meluber mengunci persimpangan, dan AgenRute mengarahkan kendaraan ke jalan alternatif.",
        keyChallenges: [
          "Mencegah antrean kendaraan mengunci persimpangan di belakangnya saat jalan menyempit menjadi 1 lajur.",
          "Mengubah durasi lampu lalu lintas secara dinamis tanpa melanggar batas aman waktu jeda kuning dan merah.",
          "Membuat generator jaringan jalan otomatis (build_network.py) untuk menghasilkan konfigurasi XML SUMO dengan cepat."
        ],
        deliverables: [
          "Sistem kendali multi-agen Python TraCI (katup_controller.py).",
          "Generator peta jaringan jalan multi-simpang lengkap dengan visualisasi Kali Ciliwung dan area galian.",
          "Laporan teknis final (Bab 1–5) yang mencakup pengujian sistem dan evaluasi simulasi."
        ],
        contribution: "Membangun topologi jaringan jalan Tahap 1, merancang visual koridor jalan Tahap 5 (build_network.py), serta menulis laporan progres Bab 4 dan draf MoU.",
        metrics: "Rata-rata dari empat simulasi menunjukkan perjalanan yang selesai naik 60,3% dan waktu tunggu turun 40,6% dibandingkan lampu lalu lintas dengan durasi tetap."
      },
      en: {
        architecture: "Bidirectional TCP/IP Protocol: Eclipse SUMO C++ engine operates in lockstep synchronization with Python katup_controller.py via TraCI socket commands. AgenPengamat samples induction loops per second, AgenKatup throttles upstream green intervals, and AgenRute reassigns routes to bypass arterials.",
        keyChallenges: [
          "Preventing queues from blocking upstream intersections when the road narrows from two lanes to one.",
          "Ensuring adaptive signal phase transitions satisfy minimum safety clearance intervals.",
          "Developing a procedural network compiler (build_network.py) synthesizing SUMO node, edge, and connection XML definitions."
        ],
        deliverables: [
          "Autonomous Python TraCI multi-agent daemon (katup_controller.py).",
          "Procedural multi-intersection urban network compiler including waterway and construction obstacle polygons.",
          "Final engineering report (Chapters 1–5), including system tests and simulation results."
        ],
        contribution: "Developed Stage 1 core 4-way intersection topology, Stage 5 realistic urban corridor visual compiler, and authored Chapter 4 TraCI progress deliverables.",
        metrics: "Across four simulation runs, completed trips increased by 60.3% and average waiting time fell by 40.6% compared with fixed-time signals."
      }
    }
  },
    {
    id: "survival-game",
    name: { id: "Is There Anyone?", en: "Is There Anyone?" },
    roleSummary: {
      id: "Membangun layar permainan, menu utama, perpindahan layar, dan kontrol pemain.",
      en: "Built the gameplay screen, main menu, screen transitions, and player controls.",
    },
    title: {
      id: "Is There Anyone?: Game 2D Survival Horror",
      en: "Is There Anyone?: 2D Top-Down Survival Horror Exploration Game"
    },
    category: "software_systems",
    highlight: {
      value: { id: "8", en: "8" },
      label: { id: "design pattern OOP dan save slot online", en: "OOP design patterns and online save slots" },
    },
    badge: { id: "Proyek Akhir PBO FTUI (Kelompok 4)", en: "OOP Final Project FTUI (Group 4)" },
    tagline: {
      id: "Game Desktop Java LibGDX, Spring Boot API, dan 8 Design Pattern OOP",
      en: "LibGDX Game Client, Spring Boot REST API & 8 Implemented OOP Design Patterns"
    },
    description: {
      id: "Game survival horor 2D top-down berlatar 'Desa Tumpang' yang dibuat dengan Java LibGDX dan backend Spring Boot. Game ini menerapkan 8 design pattern OOP, mekanik stamina dan bersembunyi, serta penyimpanan progres pemain secara online.",
      en: "A 2D top-down survival horror exploration game set in 'Desa Tumpang' engineered in Java LibGDX paired with a Spring Boot REST API backend. Implements 8 verified OOP design patterns, dynamic stamina and stealth mechanics, and persistent cloud save slot synchronization."
    },
    image: "/projects/is-there-anyone-poster.jpg",
    imageCaption: {
      id: "Poster game Is There Anyone?",
      en: "Is There Anyone? game poster"
    },
    tech: ["Java 17", "LibGDX (LWJGL3)", "Spring Boot", "PostgreSQL (Neon)", "Gradle"],
    docs: [
      {
        label: { id: "Slide Presentasi & Arsitektur (PDF)", en: "Presentation & Architecture Deck (PDF)" },
        url: "/docs/is-there-anyone-presentation.pdf",
        meta: { id: "PDF • 19 Slide", en: "PDF • 19 Slides" }
      }
    ],
    documentation: {
      id: {
        architecture: "Client game berbasis Java LibGDX (LWJGL3) mengatur tampilan peta dari Tiled (.tmx), tabrakan objek, dan perpindahan layar permainan. Backend Spring Boot (port 9090) mengurus login akun serta sinkronisasi slot save game ke database PostgreSQL Neon.",
        keyChallenges: [
          "Menggabungkan 8 design pattern OOP (Command, State, Strategy, Singleton, Facade, Adapter, DTO, Template Method) supaya kode tetap rapi.",
          "Menjaga request HTTP antara game client LibGDX dan server Spring Boot berjalan mulus tanpa bikin game patah-patah.",
          "Memastikan status permainan lokal tetap sinkron dengan data yang tersimpan di server."
        ],
        deliverables: [
          "Aplikasi game desktop Java (.jar) yang siap dimainkan.",
          "Backend REST API Spring Boot untuk autentikasi akun dan penyimpanan slot save game.",
          "Slide presentasi teknis 19 halaman yang membahas arsitektur dan design pattern game."
        ],
        contribution: "Mengerjakan layar utama permainan (PlayScreen), halaman menu utama (MainMenuScreen), perpindahan antar layar, serta kontrol input pemain.",
        metrics: "8 Design Pattern OOP & Penyimpanan Save Slot Online"
      },
      en: {
        architecture: "Client-Server Architecture: LibGDX (LWJGL3) client manages Tiled map (.tmx) layer rendering, collision physics, and game screen transitions. Spring Boot REST server (port 9090) handles player authentication and synchronizes multi-slot game states to a cloud PostgreSQL database.",
        keyChallenges: [
          "Implementing 8 discrete OOP design patterns (Command, State, Strategy, Singleton, Facade, Adapter, DTO, Template Method) within a decoupled architecture.",
          "Handling asynchronous HTTP REST communication between the LibGDX frame rendering loop and the Spring Boot backend.",
          "Ensuring persistent game state integrity across local player actions and cloud database records."
        ],
        deliverables: [
          "Runnable desktop Java application (.jar) and full source codebase.",
          "Spring Boot REST API backend supporting persistent player save slots.",
          "Comprehensive 19-slide technical presentation report detailing architecture and pattern implementations."
        ],
        contribution: "Developed core gameplay screens (PlayScreen), MainMenuScreen, screen state management, and user input mapping.",
        metrics: "8 Verified OOP Design Patterns & Cloud Save Slot Synchronization"
      }
    }
  },
  {
    id: "lapak-ui",
    name: { id: "Lapak UI", en: "Lapak UI" },
    roleSummary: {
      id: "Mengembangkan katalog, halaman produk, dan alur reservasi untuk marketplace mahasiswa UI.",
      en: "Built the catalog, product pages, and reservation flow for a campus marketplace.",
    },
    title: {
      id: "Lapak UI: Marketplace & Forum Mahasiswa UI",
      en: "Lapak UI: Campus Marketplace & Student Community Platform"
    },
    category: "software_systems",
    highlight: {
      value: { id: "13", en: "13" },
      label: { id: "entitas PostgreSQL dan 4 kanal notifikasi", en: "PostgreSQL entities and 4 notification channels" },
    },
    badge: { id: "Proyek Sistem Basis Data FTUI (Kelompok 12)", en: "Database Systems Project FTUI (Group 12)" },
    tagline: {
      id: "Next.js 16, 13 Entitas PostgreSQL, Redis TTL Timer, & Realtime Chat Supabase",
      en: "Next.js 16, 13 PostgreSQL Entities, Redis TTL Timer & Supabase Realtime Chat"
    },
    description: {
      id: "Platform jual-beli barang bekas, jasa, dan forum diskusi khusus untuk mahasiswa Universitas Indonesia. Dilengkapi katalog filter fakultas, timer reservasi otomatis berbasis Redis (2–72 jam), chat real-time Supabase, notifikasi multi-kanal, serta sistem COD konfirmasi ganda.",
      en: "A dedicated campus marketplace and community platform built for Universitas Indonesia students. Features faculty-scoped catalog filtering, Redis TTL automated reservation timers (2–72h), Supabase realtime chat, multi-channel alerts, and Double-Confirmation COD verification."
    },
    image: "/projects/lapak-ui-katalog.png",
    imageCaption: {
      id: "Pencarian produk di katalog Lapak UI",
      en: "Product search in the Lapak UI catalog"
    },
    tech: ["Next.js 16", "TypeScript", "PostgreSQL", "Prisma ORM v7", "Redis (TTL)", "TailwindCSS v4"],
    docs: [
      {
        label: { id: "Slide Presentasi & Skema DB (PDF)", en: "Presentation & DB Schema (PDF)" },
        url: "/docs/lapak-ui-presentation.pdf",
        meta: { id: "PDF • 12 Slide", en: "PDF • 12 Slides" }
      }
    ],
    documentation: {
      id: {
        architecture: "Monorepo Next.js 16 (App Router) dengan PostgreSQL & Prisma ORM v7 (13 entitas ternormalisasi), Redis untuk timer kedaluwarsa reservasi (TTL 2–72 jam) tanpa polling cron ke database, serta realtime chat berbasis Supabase. Autentikasi diamankan dengan bcrypt (salt 12), cookie httpOnly JWT (jose), SameSite Strict, dan Edge middleware.",
        keyChallenges: [
          "Mengganti cron job PostgreSQL dengan Redis TTL expiry key agar pembatalan reservasi otomatis akurat hingga hitungan detik tanpa membebani database.",
          "Menjaga alur COD konfirmasi ganda serta integrasi notifikasi lintas kanal (In-App, Email, Telegram, dan Google Calendar).",
          "Menyatukan fitur marketplace, wishlist, rating/review, dan social feed komunitas mahasiswa dalam satu antarmuka yang konsisten."
        ],
        deliverables: [
          "Platform marketplace & komunitas fullstack Next.js 16 dengan dashboard admin, penjual, dan pembeli.",
          "13 entitas relasional PostgreSQL di Prisma v7 + integrasi Redis TTL reservation timer.",
          "Slide presentasi arsitektur & basis data Kelompok 12 Praktikum Sistem Basis Data FTUI."
        ],
        contribution: "Tim Frontend (bersama Yusri Sukur) yang mengerjakan halaman jelajah katalog & detail produk (/marketplace, /marketplace/[id]), manajemen jualan (/sell, /my-products), wishlist, serta alur reservasi dan riwayat transaksi.",
        metrics: "13 Entitas PostgreSQL 3NF, Timer Redis TTL (2–72 Jam), & 4 Kanal Notifikasi"
      },
      en: {
        architecture: "Next.js 16 App Router fullstack platform backed by PostgreSQL & Prisma ORM v7 (13 normalized entities), Redis TTL expiry keys (2–72h) for precision reservation cancellation without database polling, and Supabase realtime chat. Secured via bcrypt (salt-12), httpOnly JWT cookies (jose), SameSite Strict, and Edge middleware.",
        keyChallenges: [
          "Replacing imprecise PostgreSQL cron jobs with Redis TTL expiry keys for second-accurate reservation auto-cancellation without polling overhead.",
          "Orchestrating Double-Confirmation COD state transitions with 4-channel notifications (In-App, Email, Telegram, and Google Calendar).",
          "Unifying product/service listings, community social feeds, wishlists, and real-time buyer-seller messaging in one cohesive UX."
        ],
        deliverables: [
          "Fullstack Next.js 16 campus marketplace featuring Seller, Buyer, and Admin dashboards.",
          "13-entity PostgreSQL relational schema in Prisma v7 paired with Redis TTL reservation automation.",
          "Database & system architecture presentation deck for Group 12 Database Systems Lab FTUI."
        ],
        contribution: "Frontend Engineer (alongside Yusri Sukur) building catalog browsing & product details (/marketplace, /marketplace/[id]), seller listings (/sell, /my-products), wishlists, and reservation/transaction user flows.",
        metrics: "13 PostgreSQL 3NF Entities, Redis TTL Timer (2–72h) & 4 Notification Channels"
      }
    }
  },
  {
    id: "dad-pricing",
    name: { id: "Prediksi Harga Komputer", en: "Computer Price Prediction" },
    roleSummary: {
      id: "Bersama tim, menyiapkan data, menyeleksi fitur, dan mengevaluasi model prediksi harga.",
      en: "Worked with the team to prepare data, select features, and evaluate price prediction models.",
    },
    title: {
      id: "Prediksi Harga Komputer: Pipeline Machine Learning Regresi (100K Data)",
      en: "Automated Computer Price Prediction: Regression ML Pipeline (100K Dataset)"
    },
    category: "ai_data",
    highlight: {
      value: { id: "87,85%", en: "87.85%" },
      label: { id: "R² pada data uji, dari 100.000 data", en: "test R², from 100,000 rows" },
    },
    badge: { id: "Proyek Dasar Analitik Data UI (Kelompok 8)", en: "Data Analytics Project UI (Group 8)" },
    tagline: {
      id: "Metodologi CRISP-DM, Winsorization Outlier, Seleksi Fitur RFE, & Random Forest (R² 87,85%)",
      en: "CRISP-DM Pipeline, IQR Winsorization, Ridge RFE Selection & Random Forest (87.85% R²)"
    },
    description: {
      id: "Sistem prediksi harga komputer otomatis berbasis supervised machine learning memakai 100.000 data spesifikasi hardware (33 atribut, 0% missing values). Mengikuti 6 tahapan CRISP-DM mulai dari audit outlier IQR & Winsorization, feature engineering, seleksi fitur RFE, sampai evaluasi 5 algoritma regresi dengan Random Forest sebagai model terbaik.",
      en: "Automated computer hardware pricing pipeline built with supervised regression on a 100,000-row specification dataset (33 features, 0% missing values). Implements all 6 CRISP-DM phases including IQR Winsorization, encoding, Ridge RFE feature selection, and 5-fold cross-validated benchmarking across five regression models."
    },
    image: "/projects/dad-pricing.png",
    imageCaption: {
      id: "Scatter Plot Aktual vs Prediksi Harga Komputer (Random Forest R² 87,85%)",
      en: "Actual vs Predicted Hardware Price Scatter Plot (Random Forest)"
    },
    tech: ["Python", "Scikit-Learn", "Pandas", "Random Forest", "Ridge RFE", "GridSearchCV"],
    docs: [
      {
        label: { id: "Dek Analisis CRISP-DM & ML (PDF)", en: "CRISP-DM & ML Analytics Deck (PDF)" },
        url: "/docs/dad-computer-price-prediction.pdf",
        meta: { id: "PDF • 56 Slide", en: "PDF • 56 Slides" }
      }
    ],
    documentation: {
      id: {
        architecture: "Pipeline CRISP-DM lengkap pada 100.000 baris × 33 kolom (13 kategorikal & 20 numerikal): Outlier pada harga (976 data) dan RAM (60 data) dideteksi lewat IQR lalu ditangani dengan Winsorization tanpa menghapus baris. Setelah Price Binning, One-Hot, dan Ordinal Encoding (51 fitur), seleksi fitur Wrapper Method (Ridge Regression + RFE) memilih 15 fitur paling berpengaruh (df_wrapper.csv) sebelum dilatih pada 5 model dengan 5-Fold Cross Validation.",
        keyChallenges: [
          "Menangani distribusi harga yang miring ke kanan (skewness 0,98, kurtosis 4,89) serta nilai ekstrem tanpa menghilangkan data asli lewat teknik Winsorization.",
          "Menyaring 51 fitur hasil encoding untuk mencegah redundansi dan multikolinearitas menjadi 15 fitur inti paling optimal.",
          "Membandingkan secara objektif 5 algoritma regresi (KNN, Linear Regression, SVR, Decision Tree, Random Forest) via GridSearchCV dan analisis residual plot."
        ],
        deliverables: [
          "Dataset bersih hasil seleksi fitur optimal (df_wrapper.csv: 100.000 observasi × 15 fitur terbaik).",
          "Model Random Forest Regressor ter-tuning dengan performa terbaik: Test R² = 87,85% dan Test MAE = $157.13.",
          "Dek presentasi analitik lengkap 56 halaman mencakup EDA, heatmap korelasi, hexbin density, residual plot, dan diagnosis overfitting."
        ],
        contribution: "Anggota tim Kelompok Keren (bersama Marshal Aufa Diliyana, Yusri Sukur, dan Zahir) yang berkolaborasi menyusun pipeline CRISP-DM mulai dari eksplorasi data, preprocessing, feature selection, hingga evaluasi performa model.",
        metrics: "Random Forest Regressor: Test R² = 87,85% | Test MAE = $157.13 (100.000 data)"
      },
      en: {
        architecture: "End-to-end 6-phase CRISP-DM pipeline on 100,000 rows × 33 columns (13 categorical & 20 numerical): Outliers in price (976 rows) and RAM (60 rows) are clamped via IQR Winsorization to preserve distribution integrity. Price Binning, One-Hot, and Ordinal Encoding yield 51 features, later pruned via Ridge RFE wrapper selection to 15 top predictors (df_wrapper.csv) and evaluated across 5 models with 5-Fold CV.",
        keyChallenges: [
          "Handling right-skewed price distributions (skewness 0.98, kurtosis 4.89) and hardware extremes via Winsorization without dropping records.",
          "Eliminating feature redundancy and multicollinearity from 51 encoded features down to 15 high-signal predictors.",
          "Benchmarking KNN, Linear Regression, SVR, Decision Tree, and Random Forest under GridSearchCV, 5-fold CV, and residual diagnostics."
        ],
        deliverables: [
          "Feature-selected modeling dataset (df_wrapper.csv: 100,000 rows × 15 optimal features).",
          "Tuned Random Forest Regressor achieving Test R² = 87.85% and Test MAE = $157.13.",
          "Comprehensive 56-slide analytical report covering EDA, correlation heatmaps, hexbin density plots, residual plots, and overfitting diagnosis."
        ],
        contribution: "Collaborated within a 4-member team (Kelompok Keren alongside Marshal Aufa Diliyana, Yusri Sukur, and Zahir) across CRISP-DM data exploration, Winsorization preprocessing, RFE feature selection, and regression evaluation.",
        metrics: "Random Forest Regressor: Test R² = 87.85% | Test MAE = $157.13 (100K rows)"
      }
    }
  },
  {
    id: "big-data",
    name: { id: "Hadoop MapReduce", en: "Hadoop MapReduce" },
    roleSummary: {
      id: "Menulis implementasi Java MapReduce dan menyusun laporan analisis pemrosesan data.",
      en: "Wrote the Java MapReduce implementation and prepared the data processing reports.",
    },
    title: {
      id: "Hadoop MapReduce: Pengolahan Data & Log Server Skala Besar",
      en: "Hadoop MapReduce: Distributed Big Data Analytics Pipeline"
    },
    category: "ai_data",
    highlight: {
      value: { id: ">99%", en: ">99%" },
      label: { id: "lebih sedikit transfer data di fase shuffle", en: "less data transferred in the shuffle phase" },
    },
    badge: { id: "Praktikum Pemrosesan Data Terdistribusi FTUI", en: "Distributed Data Processing FTUI" },
    tagline: {
      id: "Optimasi Top-K dengan Bounded Min-Heap & Analisis Log Web di HDFS",
      en: "Top-K Bounded Min-Heap Pattern & Large-Scale Web Server Log Analytics on HDFS"
    },
    description: {
      id: "Implementasi pengolahan data terdistribusi menggunakan MapReduce di cluster Apache Hadoop 3.x dan HDFS. Memakai teknik bounded min-heap di memori Mapper untuk memangkas transfer data antar-node lebih dari 99% saat menyaring peringkat teratas maupun menganalisis log server.",
      en: "Design and implementation of distributed big data processing algorithms on Apache Hadoop 3.x and HDFS. Implements an in-memory bounded min-heap TreeMap pattern reducing network shuffle transfer overhead by over 99%, paired with high-throughput web server access log analytical pipelines."
    },
    image: "/projects/hadoop-log-analysis.png",
    imageCaption: {
      id: "Grafik Analisis Lalu Lintas Endpoint & Konsumsi Bandwidth Log Web Server",
      en: "Hadoop MapReduce Web Server Endpoint Hits & Bandwidth Analysis"
    },
    tech: ["Apache Hadoop 3.3.6", "HDFS", "Java MapReduce", "YARN", "Distributed Computing"],
    docs: [
      {
        label: { id: "Laporan Praktikum MapReduce (PDF)", en: "MapReduce Lab Reports (PDF)" },
        url: "/docs/hadoop-mapreduce-reports.pdf",
        meta: { id: "PDF • 15 Hal", en: "PDF • 15 Pages" }
      }
    ],
    documentation: {
      id: {
        architecture: "File data berukuran besar dipecah ke dalam blok HDFS. Di tahap Map, program menyimpan 10 data teratas sementara di struktur TreeMap (bounded min-heap) dalam memori lokal, sehingga hanya 10 kandidat terbaik yang dikirim lewat jaringan ke tahap Reduce.",
        keyChallenges: [
          "Mengurangi beban transfer jaringan di fase shuffle dengan menyaring 10 kandidat teratas langsung di memori lokal Mapper.",
          "Memperbaiki beberapa error sintaks pada konfigurasi Driver Hadoop Job dari panduan awal agar bisa dikompilasi ke JAR.",
          "Mencocokkan hasil hitungan log web server (metode HTTP, status respon, dan bandwidth) dengan pemrosesan biasa."
        ],
        deliverables: [
          "Kode program Java Mapper dan Reducer pola Top-K (top_10_Movies_Mapper.java, top_10_Movies_Reducer.java).",
          "Dua laporan praktikum lengkap: Pemrograman MapReduce (8 halaman) dan Analisis Use Case Lanjutan (7 halaman).",
          "Hasil eksekusi output cluster (part-r-00000) beserta grafik perbandingan performa cluster Hadoop."
        ],
        contribution: "Menulis langsung seluruh kode Java MapReduce, mengimplementasikan algoritma bounded min-heap TreeMap, serta menyusun kedua laporan analisis.",
        metrics: "Mengurangi lalu lintas transfer data fase shuffle lebih dari 99%"
      },
      en: {
        architecture: "Distributed Compute Pipeline: Raw data partitioned into HDFS blocks. The Mapper executes local in-memory filtering using a Red-Black Tree bounded min-heap (TreeMap bounded to size 10). Emitted candidates undergo cluster shuffle and sort, where the Reducer executes deterministic global ranking.",
        keyChallenges: [
          "Eliminating severe network shuffle transfer bottlenecks by filtering local Top-K candidates directly in Mapper memory prior to emission.",
          "Debugging and correcting syntax errors within the Hadoop Job Driver configuration to ensure clean JAR compilation.",
          "Verifying distributed web server log aggregations (HTTP methods, response status codes, bandwidth) against sequential baselines."
        ],
        deliverables: [
          "Complete Java Mapper and Reducer source implementations (top_10_Movies_Mapper.java, top_10_Movies_Reducer.java).",
          "Two comprehensive technical reports: MapReduce Programming Report (8 pages) and Advanced Log Analytics Report (7 pages).",
          "Verified distributed execution outputs (part-r-00000) and throughput scaling performance evaluation benchmarks."
        ],
        contribution: "Sole author and developer of Java MapReduce implementations, bounded min-heap TreeMap algorithm, and distributed log analytical evaluations.",
        metrics: "Over 99% network shuffle transfer reduction achieved via in-memory bounded min-heap"
      }
    }
  },
  {
    id: "fraud-detection",
    name: { id: "Deteksi Fraud E-Commerce", en: "E-Commerce Fraud Detection" },
    roleSummary: {
      id: "Membuat dashboard Streamlit, penyimpanan MongoDB, dan pembaca arsip Parquet.",
      en: "Built the Streamlit dashboard, the MongoDB storage layer, and the Parquet archive reader.",
    },
    title: {
      id: "Deteksi Fraud & Analitik E-Commerce Real-Time",
      en: "Real-Time E-Commerce Fraud Detection & Analytics"
    },
    category: "ai_data",
    highlight: {
      value: { id: "5,7×", en: "5.7×" },
      label: { id: "query Spark lebih cepat pada 1 juta baris", en: "faster Spark query on 1 million rows" },
    },
    badge: { id: "Proyek Akhir Teknologi Big Data (Kelompok 12)", en: "Big Data Technology Final Project (Group 12)" },
    tagline: {
      id: "Dari aliran transaksi Kafka sampai saran tindakan di dashboard",
      en: "From a Kafka transaction stream to suggested actions on a dashboard"
    },
    description: {
      id: "Sistem yang membaca simulasi transaksi, clickstream, dan ulasan pembeli secara real-time, menandai tiga pola fraud, lalu menyarankan tindakan seperti verifikasi OTP atau menahan transaksi.",
      en: "A system that reads simulated transactions, clickstream events, and buyer reviews in real time, flags three fraud patterns, and suggests actions such as OTP verification or holding a transaction."
    },
    image: "/projects/fraud-dashboard.png",
    imageCaption: {
      id: "Dashboard pemantauan event dan alert fraud, memakai data simulasi",
      en: "Event and fraud alert monitoring dashboard, using simulated data"
    },
    tech: ["Apache Spark", "Apache Kafka", "MongoDB", "Parquet", "Streamlit", "Docker Compose"],
    docs: [],
    repo: "https://github.com/ZulfahmiFjr/bigdata-ecommerce-fraud",
    documentation: {
      id: {
        architecture: "Producer Python mengirim event ke satu topik Apache Kafka. Spark Structured Streaming membaca topik itu dan mendeteksi transaksi kilat, nominal melonjak, serta ulasan berindikasi penipuan. Metrik, alert, dan saran tindakan disimpan di MongoDB, sedangkan arsip historis disimpan sebagai Parquet yang dipartisi menurut tanggal dan kategori. Dashboard Streamlit membaca keduanya.",
        keyChallenges: [
          "Menjalankan seluruh layanan di VPS 2 vCPU dan RAM 4 GB, dengan batas memori untuk setiap container.",
          "Menjaga dashboard tetap ringan saat arsip terdiri dari ribuan file Parquet, dengan membaca sampel dari file terbaru.",
          "Mempercepat query analitik lewat partisi Parquet, jumlah shuffle partition yang lebih kecil, dan caching."
        ],
        deliverables: [
          "Dashboard dengan empat tab: pemantauan real-time, saran tindakan, data historis, dan hasil benchmark.",
          "Pipeline lengkap yang dijalankan dengan Docker Compose.",
          "Benchmark 1 juta baris: waktu query turun dari 39,7 menjadi 7,0 detik dan ukuran data dari 180,8 menjadi 9,2 MB."
        ],
        contribution: "Membuat modul koneksi dan penyimpanan MongoDB, pembaca arsip Parquet dengan filter tanggal dan kategori, serta dashboard Streamlit beserta keempat tabnya. Producer, streaming, dan benchmark dikerjakan bersama tim.",
        metrics: "Query 5,7× lebih cepat dan penyimpanan 94,9% lebih hemat dalam benchmark tim"
      },
      en: {
        architecture: "A Python producer sends events to a single Apache Kafka topic. Spark Structured Streaming reads it and detects transaction bursts, unusually large amounts, and reviews that suggest a scam. Metrics, alerts, and suggested actions go to MongoDB, while history is archived as Parquet partitioned by date and category. The Streamlit dashboard reads from both.",
        keyChallenges: [
          "Running every service on a VPS with 2 vCPUs and 4 GB of RAM, with a memory limit on each container.",
          "Keeping the dashboard light when the archive holds thousands of Parquet files, by sampling from the newest ones.",
          "Speeding up analytical queries with Parquet partitions, fewer shuffle partitions, and caching."
        ],
        deliverables: [
          "A dashboard with four tabs: real-time monitoring, suggested actions, historical data, and benchmark results.",
          "A complete pipeline that runs with Docker Compose.",
          "A 1-million-row benchmark: query time fell from 39.7 to 7.0 seconds and data size from 180.8 to 9.2 MB."
        ],
        contribution: "Built the MongoDB connection and storage module, the Parquet archive reader with date and category filters, and the Streamlit dashboard with its four tabs. The producer, streaming, and benchmark parts were team work.",
        metrics: "5.7× faster queries and 94.9% less storage in the team's benchmark"
      }
    }
  },
  {
    id: "ftannounce",
    name: { id: "FTAnnounce", en: "FTAnnounce" },
    roleSummary: {
      id: "Mengerjakan halaman login, penyesuaian feed, dan tombol keluar.",
      en: "Worked on the login page, feed adjustments, and the sign-out button.",
    },
    title: {
      id: "FTAnnounce: Pengumuman Terpusat Fakultas Teknik UI",
      en: "FTAnnounce: One Place for UI Engineering Announcements"
    },
    category: "software_systems",
    highlight: {
      value: { id: "23", en: "23" },
      label: { id: "kanal pengumuman dan arsip majalah", en: "announcement and magazine archive channels" },
    },
    badge: { id: "Proyek Basis Data FTUI (Kelompok 4)", en: "FTUI Database Project (Group 4)" },
    tagline: {
      id: "Pengumuman kampus per kanal, tidak lagi tertimbun di grup chat",
      en: "Campus announcements by channel, no longer buried in group chats"
    },
    description: {
      id: "Aplikasi web yang mengumpulkan pengumuman Fakultas Teknik UI ke dalam kanal departemen, beasiswa, magang, dan akademik. Admin dapat menerbitkan pengumuman, mengatur prioritas, dan menyematkannya.",
      en: "A web app that gathers Universitas Indonesia engineering announcements into department, scholarship, internship, and academic channels. Admins can publish, prioritise, and pin announcements."
    },
    image: "/projects/ftannounce-login.png",
    imageCaption: {
      id: "Halaman login admin FTAnnounce",
      en: "FTAnnounce admin login page"
    },
    tech: ["React", "Node.js / Express", "Apache Cassandra", "JWT", "Tailwind CSS", "Docker Compose"],
    docs: [],
    repo: "https://github.com/niconett18/FTAnnounce",
    documentation: {
      id: {
        architecture: "Frontend React memanggil REST API Express. Pengumuman disimpan di Apache Cassandra dengan partisi menurut kanal dan bulan, lalu diurutkan dari yang terbaru, sehingga feed bisa diambil tanpa JOIN. Rute admin dilindungi JWT, dan rate limiter menolak permintaan yang berlebihan.",
        keyChallenges: [
          "Merancang tabel Cassandra berdasarkan pola baca feed, bukan normalisasi relasional.",
          "Membuat pengumuman darurat dan yang disematkan tetap mudah ditemukan.",
          "Membatasi lonjakan permintaan tanpa mengganggu pemakaian biasa."
        ],
        deliverables: [
          "Aplikasi web dengan feed per kanal, tiga tingkat prioritas, dan mode gelap.",
          "REST API dengan login admin, rate limiting, dan data awal untuk percobaan.",
          "Dokumentasi skema, alur sistem, dan load testing di repositori."
        ],
        contribution: "Memperbarui halaman login, menyesuaikan tampilan feed serta konfigurasi rate limit dan Docker Compose, dan menambahkan tombol keluar. Saya juga ikut menyusun dokumentasi dan slide presentasi."
      },
      en: {
        architecture: "The React frontend calls an Express REST API. Announcements are stored in Apache Cassandra, partitioned by channel and month and sorted newest first, so a feed loads without JOINs. Admin routes are protected with JWT, and a rate limiter rejects excessive requests.",
        keyChallenges: [
          "Designing Cassandra tables around how the feed is read instead of relational normalisation.",
          "Keeping urgent and pinned announcements easy to find.",
          "Limiting request spikes without getting in the way of normal use."
        ],
        deliverables: [
          "A web app with per-channel feeds, three priority levels, and dark mode.",
          "A REST API with admin login, rate limiting, and seed data for trying it out.",
          "Schema, system flow, and load testing documentation in the repository."
        ],
        contribution: "Updated the login page, adjusted the feed and the rate limit and Docker Compose configuration, and added the sign-out button. I also helped with the documentation and presentation slides."
      }
    }
  }
];

export const skillGroups = [
  {
    title: { id: "Bahasa Pemrograman", en: "Programming Languages" },
    desc: {
      id: "Terbiasa menulis kode dari level sistem di C & Java hingga scripting Python dan web TypeScript.",
      en: "Comfortable building from systems-level C & Java up to Python data pipelines and TypeScript web apps."
    },
    items: ["C", "Java 17", "Python 3", "TypeScript", "JavaScript", "SQL"]
  },
  {
    title: { id: "Web & Backend", en: "Web & Backend" },
    desc: {
      id: "Membangun aplikasi web fullstack modern beserta REST API yang cepat dan aman.",
      en: "Building responsive fullstack web applications paired with fast, reliable REST APIs."
    },
    items: ["Next.js 16", "React 19", "FastAPI", "Node.js / Express", "Spring Boot", "Tailwind CSS"]
  },
  {
    title: { id: "Database & Cache", en: "Databases & Cache" },
    desc: {
      id: "Perancangan skema database relasional 3NF, ORM, hingga manajemen timer otomatis dengan Redis.",
      en: "Normalized 3NF relational modeling, type-safe ORM workflows, and Redis TTL caching."
    },
    items: ["PostgreSQL", "Prisma ORM v7", "Redis (TTL)", "MongoDB", "Supabase", "MySQL"]
  },
  {
    title: { id: "AI, Data & Simulasi", en: "AI, Data & Simulation" },
    desc: {
      id: "Pengolahan data besar, model regresi ML, pencarian dokumen RAG, dan simulasi lalu lintas.",
      en: "Big data processing, regression modeling, context-grounded RAG retrieval, and traffic simulation."
    },
    items: ["Scikit-Learn", "Pandas", "FAISS RAG", "Hadoop MapReduce", "Apache Spark", "Eclipse SUMO", "Python TraCI"]
  },
  {
    title: { id: "Jaringan & Keamanan Sesi", en: "Networking & Security" },
    desc: {
      id: "Pemrograman socket TCP/IP, analisis paket jaringan, rate limiting, dan autentikasi web aman.",
      en: "Real-time TCP/IP sockets, packet inspection, rate limiting, and secure JWT web authentication."
    },
    items: ["TCP/IP Sockets", "Wireshark", "JWT (HTTP-Only)", "Helmet", "Rate Limiting"]
  },
  {
    title: { id: "Tools & Lingkungan Kerja", en: "Tools & Infrastructure" },
    desc: {
      id: "Alur kolaborasi proyek, containerization, otomasi build, dan pengujian endpoint API.",
      en: "Version-controlled collaboration, containers, automated builds, and API testing workflows."
    },
    items: ["Git", "Docker", "Gradle", "Linux / WSL", "Postman", "Vite"]
  }
];
