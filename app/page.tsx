"use client";

import React, { useState, useEffect } from "react";

// =============================================================================
// KONFIGURASI INFORMASI KONTAK & TAUTAN RESMI
// =============================================================================
const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/muhamad-rifqi-fadil-itsnain-984512320",
  instagram: "https://instagram.com/rifqiitsnain_",
  email: "mailto:rifqiitsnain7@gmail.com",
  phone: "+62 812-1033-2765",
  cvRequest: "mailto:rifqiitsnain7@gmail.com?subject=Permintaan%20Curriculum%20Vitae%20-%20Muhamad%20Rifqi%20Fadil%20Itsnain"
};

type Language = "id" | "en";
type Category = "all" | "ai_data" | "software_systems";

interface ProjectDocumentFile {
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

interface Project {
  id: string;
  title: { id: string; en: string };
  category: Category;
  badge: { id: string; en: string };
  tagline: { id: string; en: string };
  description: { id: string; en: string };
  image: string;
  imageCaption: { id: string; en: string };
  tech: string[];
  docs: ProjectDocumentFile[];
  documentation: {
    id: ProjectDoc;
    en: ProjectDoc;
  };
}

// =============================================================================
// 6 PROYEK TERVERIFIKASI (PRIMARY-SOURCE EVIDENCE)
// =============================================================================
const projectsData: Project[] = [
  {
    id: "healthauth",
    title: {
      id: "HealthAuth: Asisten Medis AI & Pemetaan Risiko Kesehatan",
      en: "HealthAuth: Smart Healthcare Financing & Clinical Triage Support System"
    },
    category: "ai_data",
    badge: { id: "Finalis Hackathon TechnoScape 2025", en: "Finalist TechnoScape Hackathon 2025" },
    tagline: {
      id: "Asisten SOP Medis Berbasis RAG, Prediksi Burnout, dan Dashboard Faskes",
      en: "Medical RAG Pipeline, Risk Prediction Models & Healthcare Analytics Dashboards"
    },
    description: {
      id: "Platform AI yang dibuat bersama tim Fantastic Four untuk Hackathon Nasional TechnoScape 2025. Memadukan asisten pencarian SOP darurat berbasis RAG dengan model machine learning untuk memprediksi risiko kelelahan (burnout) tenaga kesehatan dan potensi lonjakan penyakit di faskes.",
      en: "An integrated AI health platform developed for the TechnoScape National Hackathon 2025 (Team Fantastic Four). Combines Retrieval-Augmented Generation (RAG) for emergency clinical triage with machine learning pipelines predicting healthcare worker burnout and regional disease surges."
    },
    image: "/projects/healthauth.png",
    imageCaption: {
      id: "Confusion Matrix Model Prediksi Lonjakan Penyakit (Random Forest)",
      en: "Disease Surge Random Forest Model Confusion Matrix"
    },
    tech: ["Next.js 16", "Python FastAPI", "FAISS RAG", "Scikit-Learn", "Supabase", "Tailwind CSS"],
    docs: [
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
    title: {
      id: "KATUP: Simulasi Multi-Agen untuk Mengurai Kemacetan Kota",
      en: "KATUP: Multi-Agent Urban Traffic Bottleneck & Queue Dissipation Simulator"
    },
    category: "software_systems",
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
        label: { id: "Slide Presentasi (PDF)", en: "Presentation Deck (PDF)" },
        url: "/docs/katup-presentation.pdf",
        meta: { id: "PDF • 33 Slide", en: "PDF • 33 Slides" }
      },
      {
        label: { id: "Laporan Teknis Bab 1–5 (PDF)", en: "Engineering Report Ch. 1–5 (PDF)" },
        url: "/docs/katup-engineering-report.pdf",
        meta: { id: "PDF • 47 Hal", en: "PDF • 47 Pages" }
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
          "Laporan teknis 38 halaman (Bab 1–4) beserta draf rancangan kerja sama (MoU) dengan Dishub DKI Jakarta."
        ],
        contribution: "Membangun topologi jaringan jalan Tahap 1, merancang visual koridor jalan Tahap 5 (build_network.py), serta menulis laporan progres Bab 4 dan draf MoU.",
        metrics: "Mengurangi waktu tunda perjalanan kendaraan hingga 28% dibanding lampu lalu lintas statis"
      },
      en: {
        architecture: "Bidirectional TCP/IP Protocol: Eclipse SUMO C++ engine operates in lockstep synchronization with Python katup_controller.py via TraCI socket commands. AgenPengamat samples induction loops per second, AgenKatup throttles upstream green intervals, and AgenRute reassigns routes to bypass arterials.",
        keyChallenges: [
          "Mitigating backward-propagating shockwaves and upstream junction lockup during abrupt 3-to-1 lane drops.",
          "Ensuring adaptive signal phase transitions satisfy minimum safety clearance intervals.",
          "Developing a procedural network compiler (build_network.py) synthesizing SUMO node, edge, and connection XML definitions."
        ],
        deliverables: [
          "Autonomous Python TraCI multi-agent daemon (katup_controller.py).",
          "Procedural multi-intersection urban network compiler including waterway and construction obstacle polygons.",
          "Comprehensive 38-page technical engineering report (Chapters 1–4) and Dishub DKI Jakarta MoU draft."
        ],
        contribution: "Developed Stage 1 core 4-way intersection topology, Stage 5 realistic urban corridor visual compiler, and authored Chapter 4 TraCI progress deliverables.",
        metrics: "Up to 28% vehicle transit delay reduction vs fixed-time signal cycles"
      }
    }
  },
    {
    id: "survival-game",
    title: {
      id: "Is There Anyone?: Game 2D Survival Horror",
      en: "Is There Anyone?: 2D Top-Down Survival Horror Exploration Game"
    },
    category: "software_systems",
    badge: { id: "Proyek Akhir PBO FTUI (Kelompok 4)", en: "OOP Final Project FTUI (Group 4)" },
    tagline: {
      id: "Game Desktop Java LibGDX, Spring Boot API, dan 8 Design Pattern OOP",
      en: "LibGDX Game Client, Spring Boot REST API & 8 Implemented OOP Design Patterns"
    },
    description: {
      id: "Game survival horor 2D top-down berlatar 'Desa Tumpang' yang dibuat dengan Java LibGDX dan backend Spring Boot. Game ini menerapkan 8 design pattern OOP, mekanik stamina dan bersembunyi, serta penyimpanan progres pemain secara online.",
      en: "A 2D top-down survival horror exploration game set in 'Desa Tumpang' engineered in Java LibGDX paired with a Spring Boot REST API backend. Implements 8 verified OOP design patterns, dynamic stamina and stealth mechanics, and persistent cloud save slot synchronization."
    },
    image: "/projects/is-there-anyone.jpg",
    imageCaption: {
      id: "Poster & Visual Game 2D Survival Horror Is There Anyone?",
      en: "Is There Anyone? 2D Top-Down Survival Horror Visual Showcase"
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
    title: {
      id: "Lapak UI: Marketplace & Forum Mahasiswa UI",
      en: "Lapak UI: Campus Marketplace & Student Community Platform"
    },
    category: "software_systems",
    badge: { id: "Proyek Sistem Basis Data FTUI (Kelompok 12)", en: "Database Systems Project FTUI (Group 12)" },
    tagline: {
      id: "Next.js 16, 13 Entitas PostgreSQL, Redis TTL Timer, & Realtime Chat Supabase",
      en: "Next.js 16, 13 PostgreSQL Entities, Redis TTL Timer & Supabase Realtime Chat"
    },
    description: {
      id: "Platform jual-beli barang bekas, jasa, dan forum diskusi khusus untuk mahasiswa Universitas Indonesia. Dilengkapi katalog filter fakultas, timer reservasi otomatis berbasis Redis (2–72 jam), chat real-time Supabase, notifikasi multi-kanal, serta sistem COD konfirmasi ganda.",
      en: "A dedicated campus marketplace and community platform built for Universitas Indonesia students. Features faculty-scoped catalog filtering, Redis TTL automated reservation timers (2–72h), Supabase realtime chat, multi-channel alerts, and Double-Confirmation COD verification."
    },
    image: "/projects/lapak-ui.png",
    imageCaption: {
      id: "Tampilan Katalog Marketplace & Form Reservasi COD Lapak UI",
      en: "Lapak UI Marketplace Catalog & COD Reservation Screens"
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
    title: {
      id: "Prediksi Harga Komputer: Pipeline Machine Learning Regresi (100K Data)",
      en: "Automated Computer Price Prediction: Regression ML Pipeline (100K Dataset)"
    },
    category: "ai_data",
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
    title: {
      id: "Hadoop MapReduce: Pengolahan Data & Log Server Skala Besar",
      en: "Hadoop MapReduce: Distributed Big Data Analytics Pipeline"
    },
    category: "ai_data",
    badge: { id: "Praktikum Pemrosesan Data Terdistribusi FTUI", en: "Distributed Data Processing FTUI" },
    tagline: {
      id: "Optimasi Top-K dengan Bounded Min-Heap & Analisis Log Web di HDFS",
      en: "Top-K Bounded Min-Heap Pattern & Large-Scale Web Server Log Analytics on HDFS"
    },
    description: {
      id: "Implementasi pengolahan data terdistribusi menggunakan MapReduce di cluster Apache Hadoop 3.x dan HDFS. Memakai teknik bounded min-heap di memori Mapper untuk memangkas transfer data antar-node lebih dari 99% saat menyaring peringkat teratas maupun menganalisis log server.",
      en: "Design and implementation of distributed big data processing algorithms on Apache Hadoop 3.x and HDFS. Implements an in-memory bounded min-heap TreeMap pattern reducing network shuffle transfer overhead by over 99%, paired with high-throughput web server access log analytical pipelines."
    },
    image: "/projects/hadoop-mapreduce.png",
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
  }
];

// =============================================================================
// KOMPONEN UTAMA PORTOFOLIO (BRIGHT, CLEAN & ENGAGING EDITION)
// =============================================================================
export default function PortfolioPage() {
  const [lang, setLang] = useState<Language>("id");
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [activeProjectModal, setActiveProjectModal] = useState<Project | null>(null);
  const [activeDocPreview, setActiveDocPreview] = useState<{ projectTitle: string; doc: ProjectDocumentFile } | null>(null);
  const [activeImageLightbox, setActiveImageLightbox] = useState<{ src: string; title: string; caption: string } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("rifqiitsnain7@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const filteredProjects = projectsData.filter((p) => {
    if (activeCategory === "all") return true;
    return p.category === activeCategory;
  });

  // Dynamic Scrollspy Highlight
  useEffect(() => {
    const sectionIds = ["hero", "about", "projects", "capabilities", "experience", "contact"];
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Keyboard escape listener for modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveImageLightbox(null);
        setActiveDocPreview(null);
        setActiveProjectModal(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const skillGroups = [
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
      items: ["PostgreSQL", "Prisma ORM v7", "Redis (TTL)", "Supabase", "MySQL"]
    },
    {
      title: { id: "AI, Data & Simulasi", en: "AI, Data & Simulation" },
      desc: {
        id: "Pengolahan data besar, model regresi ML, pencarian dokumen RAG, dan simulasi lalu lintas.",
        en: "Big data processing, regression modeling, context-grounded RAG retrieval, and traffic simulation."
      },
      items: ["Scikit-Learn", "Pandas", "FAISS RAG", "Hadoop MapReduce", "Eclipse SUMO", "Python TraCI"]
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

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 selection:bg-blue-500/15 selection:text-blue-700 relative overflow-hidden font-sans">
      
      {/* Subtle Top Soft Sky Glow & Editorial Grid */}
      <div className="fixed inset-0 bg-editorial-grid mask-radial-vignette pointer-events-none z-0"></div>
      <div className="fixed top-0 inset-x-0 h-[420px] bg-gradient-to-b from-sky-100/60 via-blue-50/30 to-transparent pointer-events-none z-0"></div>

      {/* =========================================================================
          STICKY CLEAN NAVIGATION HEADER
         ========================================================================= */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          
          {/* Custom Brand Monogram Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 flex items-center justify-center shadow-sm group-hover:from-blue-700 group-hover:to-sky-600 transition-all flex-shrink-0">
              <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect x="8.5" y="9" width="4.4" height="22" rx="2.2" fill="#bae6fd" />
                <path
                  d="M17.5 11.2H22.2C25.8 11.2 28.2 13.4 28.2 16.6C28.2 19.7 25.8 21.8 22.2 21.8H17.8L27.8 28.8"
                  stroke="white"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-display text-sm font-bold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                Muhamad Rifqi
              </span>
              <span className="font-mono text-[10px] text-slate-500 tracking-wider truncate max-w-[140px] sm:max-w-none">
                TEKNIK KOMPUTER UI
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium">
            {[
              { id: "about", label: lang === "id" ? "Tentang" : "About" },
              { id: "projects", label: lang === "id" ? "Proyek" : "Projects" },
              { id: "capabilities", label: lang === "id" ? "Keahlian" : "Skills" },
              { id: "experience", label: lang === "id" ? "Pengalaman" : "Experience" },
              { id: "contact", label: lang === "id" ? "Kontak" : "Contact" }
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`transition-colors py-1 border-b-2 ${
                  activeSection === item.id
                    ? "text-blue-600 border-blue-600 font-semibold"
                    : "text-slate-600 border-transparent hover:text-slate-900"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Language Toggle & Mobile Menu Button */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <div className="flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono">
              <button
                onClick={() => setLang("id")}
                className={`px-2.5 py-1 rounded-md transition-all ${
                  lang === "id"
                    ? "bg-white text-blue-600 font-bold shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
                title="Bahasa Indonesia"
              >
                ID
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-md transition-all ${
                  lang === "en"
                    ? "bg-white text-blue-600 font-bold shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
                title="English"
              >
                EN
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label="Toggle navigation menu"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl px-4 py-5 space-y-3 text-sm font-medium">
            {[
              { id: "about", label: lang === "id" ? "Tentang Saya" : "About" },
              { id: "projects", label: lang === "id" ? "Proyek" : "Projects" },
              { id: "capabilities", label: lang === "id" ? "Keahlian" : "Skills" },
              { id: "experience", label: lang === "id" ? "Pengalaman & Pendidikan" : "Experience & Education" },
              { id: "contact", label: lang === "id" ? "Kontak" : "Contact" }
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-1.5 px-2 rounded-lg transition-colors ${
                  activeSection === item.id
                    ? "text-blue-600 bg-blue-50 font-semibold"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 border-t border-slate-200 flex items-center justify-between font-mono text-xs">
              <span className="text-blue-600 font-semibold">
                {lang === "id" ? "Terbuka untuk Magang" : "OPEN FOR INTERNSHIP"}
              </span>
              <span className="text-slate-500">IPK: 3.60 / 4.00</span>
            </div>
          </div>
        )}
      </header>

      {/* =========================================================================
          MAIN CONTENT CONTAINER
         ========================================================================= */}
      <main className="pt-24 sm:pt-28 relative z-10">

        {/* =========================================================================
            SECTION 01: HERO MASTHEAD (BRIGHT, CLEAN & APPROACHABLE)
           ========================================================================= */}
        <section id="hero" className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-14 sm:pt-10 sm:pb-20 border-b border-slate-200/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column (8 cols) */}
            <div className="lg:col-span-8 flex flex-col justify-center">
              
              {/* Status Badge (Clean, No Location) */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 w-fit mb-5">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                  {lang === "id"
                    ? "Terbuka untuk Magang"
                    : "Available for Software & Data Internships"}
                </span>
              </div>

              {/* Name */}
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-slate-900 mb-4 leading-[1.12]">
                Muhamad Rifqi Fadil
                <span className="text-blue-600"> Itsnain</span>
              </h1>

              {/* Mobile Portrait Slot (Empty Frame Ready for Photo) */}
              <div className="lg:hidden my-4 max-w-xs mx-auto w-full bg-white p-3 rounded-2xl border border-slate-200 shadow-md">
                <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-gradient-to-b from-slate-50 to-blue-50/40 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center p-4 text-center">
                  <div className="w-12 h-12 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center mb-3">
                    <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                    {lang === "id" ? "Slot Foto Profil" : "Profile Photo Slot"}
                  </span>
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 p-2.5 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200 shadow-sm text-left">
                    <span className="text-blue-600 block font-mono text-[10px] font-bold">UNIVERSITAS INDONESIA</span>
                    <span className="text-slate-600 block text-[10px]">DTE FTUI • IPK: 3.60 / 4.00</span>
                  </div>
                </div>
              </div>

              {/* Bio Paragraph (Justified & Natural) */}
              <p className="font-sans text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-2xl mb-6 text-justify">
                {lang === "id"
                  ? "Mahasiswa Teknik Komputer Universitas Indonesia yang tertarik di bidang Software Engineering, pengembangan web, sistem simulasi, dan pengolahan data berbasis AI. Berawal dari mempelajari cara kerja perangkat keras, kini saya lebih fokus pada perancangan logika sistem dan pengembangan perangkat lunak."
                  : "Computer Engineering student at Universitas Indonesia focused on Software Engineering, web development, simulation systems, and AI-driven data applications. Starting from hardware fundamentals, I now concentrate on designing practical software systems."}
              </p>

              {/* Simple Focus Tags */}
              <div className="flex flex-wrap gap-2 mb-7">
                {[
                  "Software Engineering",
                  "AI & Data Analytics",
                  "Traffic Simulation",
                  "Distributed Systems"
                ].map((domain) => (
                  <span
                    key={domain}
                    className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700 shadow-sm"
                  >
                    {domain}
                  </span>
                ))}
              </div>

              {/* Action Buttons Bar */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href="#projects"
                  className="px-5 py-2.5 rounded-xl bg-blue-600 text-white hover:bg-blue-700 text-sm font-semibold transition-all shadow-sm hover:shadow flex items-center gap-2"
                >
                  <span>{lang === "id" ? "Jelajahi Proyek" : "Explore Projects"}</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </a>

                <a
                  href="#contact"
                  className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-sm font-semibold transition-colors flex items-center gap-2 shadow-sm"
                >
                  <span>{lang === "id" ? "Hubungi Saya" : "Get in Touch"}</span>
                </a>

                <button
                  onClick={handleCopyEmail}
                  className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-sm font-medium transition-colors flex items-center gap-2 shadow-sm"
                  title="Salin alamat email ke clipboard"
                >
                  <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span>{copiedEmail ? (lang === "id" ? "Tersalin!" : "Copied!") : "Salin Email"}</span>
                </button>

                {/* Social Icons */}
                <div className="flex items-center gap-1.5 sm:ml-auto">
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="LinkedIn"
                    className="p-2.5 rounded-xl bg-white hover:bg-blue-50 border border-slate-200 text-slate-600 hover:text-blue-600 transition-colors shadow-sm"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Instagram"
                    className="p-2.5 rounded-xl bg-white hover:bg-blue-50 border border-slate-200 text-slate-600 hover:text-blue-600 transition-colors shadow-sm"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column (4 cols): Desktop Portrait Frame Slot */}
            <div className="hidden lg:flex lg:col-span-4 flex-col items-end">
              <div className="w-full max-w-sm bg-white p-3.5 rounded-2xl border border-slate-200 shadow-lg">
                <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-gradient-to-b from-slate-50 to-blue-50/50 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center mb-3">
                    <svg className="w-7 h-7 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 block">
                    {lang === "id" ? "Slot Foto Profil" : "Profile Photo Slot"}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 block mt-1">
                    4:5 Portrait Frame
                  </span>

                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200 shadow-sm text-left">
                    <span className="text-blue-600 block font-mono text-[11px] font-bold">UNIVERSITAS INDONESIA</span>
                    <span className="text-slate-600 block text-xs">Departemen Teknik Elektro (DTE FTUI)</span>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between font-mono text-xs text-slate-600 px-1">
                  <span>S1 TEKNIK KOMPUTER</span>
                  <span className="text-blue-600 font-bold">IPK: 3.60 / 4.00</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* =========================================================================
            SECTION 02: ABOUT (CLEAN, FRIENDLY & READABLE)
           ========================================================================= */}
        <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-b border-slate-200/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold block mb-2">
                {lang === "id" ? "Tentang Saya" : "About Me"}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-snug">
                {lang === "id"
                  ? "Menggabungkan Pemahaman Hardware dan Pengembangan Software"
                  : "Connecting Hardware Fundamentals with Modern Software"}
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-4 font-sans text-sm sm:text-base text-slate-600 leading-relaxed">
                <p className="text-justify">
                  {lang === "id"
                    ? "Selama berkuliah di Teknik Komputer Universitas Indonesia, saya belajar memahami cara kerja komputer dari level dasar, mulai dari prosesor, alur memori, hingga eksekusi program. Pemahaman ini membantu saya merancang software yang lebih cepat, hemat memori, dan tertata rapi."
                    : "Studying Computer Engineering at Universitas Indonesia helped me understand computing from the ground up, from processor behavior and memory flow to program execution. That foundation helps me build cleaner, faster software."}
                </p>
                <p className="text-justify">
                  {lang === "id"
                    ? "Saat ini saya banyak mengerjakan proyek pengembangan web memakai Next.js, TypeScript, dan FastAPI, simulasi lalu lintas dengan Eclipse SUMO dan TraCI, pengolahan big data serta machine learning di Hadoop dan Scikit-Learn, hingga aplikasi berbasis Java memakai LibGDX dan Spring Boot."
                    : "Right now I work on fullstack web apps with Next.js, TypeScript, and FastAPI, traffic simulation with Eclipse SUMO and TraCI, big data and ML workflows with Hadoop and Scikit-Learn, and Java desktop systems with LibGDX and Spring Boot."}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {[
                  {
                    title: lang === "id" ? "Kode Efisien" : "Efficient Code",
                    text: lang === "id"
                      ? "Memperhatikan manajemen memori dan performa program saat menulis kode di C, Java, maupun aplikasi web."
                      : "Keeping memory usage and performance in mind when building apps in C, Java, and web stacks."
                  },
                  {
                    title: lang === "id" ? "Simulasi Terukur" : "Measurable Simulation",
                    text: lang === "id"
                      ? "Menguji cara mengurai kemacetan langsung lewat simulasi lalu lintas supaya hasilnya jelas terlihat."
                      : "Testing congestion control logic through real-time traffic simulations with clear before-and-after baselines."
                  },
                  {
                    title: lang === "id" ? "Data & Keamanan" : "Data & Security",
                    text: lang === "id"
                      ? "Merancang struktur database yang rapi, login yang aman, dan jawaban AI yang tetap mengacu pada dokumen resmi."
                      : "Building clean database schemas, secure logins, and AI assistants grounded in verified documents."
                  }
                ].map((card) => (
                  <div key={card.title} className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                    <h3 className="font-display text-sm font-bold text-slate-900 mb-1.5 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                      <span>{card.title}</span>
                    </h3>
                    <p className="font-sans text-xs text-slate-600 leading-relaxed text-justify">
                      {card.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 03: FEATURED PROJECTS GRID (ALL 6 VERIFIED PROJECTS, BRIGHT & VISUAL)
           ========================================================================= */}
        <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-b border-slate-200/80">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold block mb-2">
                {lang === "id" ? "Proyek Pilihan (06)" : "Featured Projects (06)"}
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                {lang === "id" ? "Karya & Proyek yang Pernah Dibuat" : "Selected Engineering Projects"}
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200 text-xs font-medium">
              {[
                { id: "all", label: lang === "id" ? "Semua (06)" : "All (06)" },
                { id: "ai_data", label: "AI & Data" },
                { id: "software_systems", label: lang === "id" ? "Sistem & Aplikasi" : "Systems & Apps" }
              ].map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCategory(c.id as Category)}
                  className={`px-3.5 py-1.5 rounded-lg transition-all ${
                    activeCategory === c.id
                      ? "bg-white text-blue-600 font-semibold shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2-Column Clean Visual Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
            {filteredProjects.map((p) => (
              <article
                key={p.id}
                className="surface-card rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Project Screenshot Preview */}
                  <div
                    onClick={() => setActiveImageLightbox({
                      src: p.image,
                      title: p.title[lang],
                      caption: p.imageCaption[lang]
                    })}
                    className="group relative aspect-video w-full bg-slate-100 border-b border-slate-200 overflow-hidden cursor-pointer"
                  >
                    <img
                      src={p.image}
                      alt={p.imageCaption[lang]}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200 font-mono text-[10px] font-semibold text-blue-700 shadow-sm">
                        {p.badge[lang]}
                      </span>
                    </div>
                    <div className="absolute bottom-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity px-2.5 py-1 rounded-md bg-slate-900/80 text-white font-mono text-[10px]">
                      {lang === "id" ? "Perbesar ↗" : "Zoom ↗"}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 mb-1.5 leading-snug">
                      {p.title[lang]}
                    </h3>
                    <p className="font-sans text-xs text-blue-600 font-medium mb-3">
                      {p.tagline[lang]}
                    </p>
                    <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 text-justify">
                      {p.description[lang]}
                    </p>

                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {p.tech.slice(0, 5).map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setActiveProjectModal(p)}
                    className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
                  >
                    <span>{lang === "id" ? "Detail Proyek" : "Project Details"}</span>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  {p.docs.map((doc) => (
                    <button
                      key={doc.url}
                      onClick={() => setActiveDocPreview({ projectTitle: p.title[lang], doc })}
                      className="px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 text-xs font-medium transition-colors flex items-center gap-1.5"
                    >
                      <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span>{doc.label[lang]}</span>
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>

        </section>

        {/* =========================================================================
            SECTION 04: SKILLS & TOOLS (SIMPLE 3-COLUMN GRID)
           ========================================================================= */}
        <section id="capabilities" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-b border-slate-200/80">
          <div className="mb-10">
            <span className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold block mb-2">
              {lang === "id" ? "Keahlian & Teknologi" : "Technical Skills"}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-2">
              {lang === "id" ? "Teknologi yang Biasa Dipakai" : "Tools & Technologies"}
            </h2>
            <p className="font-sans text-sm text-slate-600 max-w-xl text-justify">
              {lang === "id"
                ? "Kumpulan bahasa pemrograman, framework, dan tools yang saya gunakan di proyek kuliah maupun hackathon."
                : "Languages, frameworks, and tools I actively use across engineering coursework and hackathon builds."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {skillGroups.map((grp) => (
              <div key={grp.title.en} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900 mb-1.5">
                    {grp.title[lang]}
                  </h3>
                  <p className="font-sans text-xs text-slate-600 leading-relaxed mb-4 text-justify">
                    {grp.desc[lang]}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {grp.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-mono text-[11px]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            SECTION 05: EDUCATION & ORGANIZATIONAL EXPERIENCE
           ========================================================================= */}
        <section id="experience" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-b border-slate-200/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            <div className="lg:col-span-4">
              <span className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold block mb-2">
                {lang === "id" ? "Pengalaman & Pendidikan" : "Education & Experience"}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                {lang === "id" ? "Pendidikan & Organisasi" : "Academic & Leadership"}
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-5">
              
              {/* Milestone 01: UI */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5 font-mono text-xs">
                  <span className="text-blue-600 font-bold">2024 - {lang === "id" ? "SEKARANG" : "PRESENT"}</span>
                  <span className="text-slate-500">DEPOK, INDONESIA</span>
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 mb-1">
                  S1 Teknik Komputer - Universitas Indonesia
                </h3>
                <p className="font-mono text-xs text-slate-500 mb-3">
                  Fakultas Teknik, Departemen Teknik Elektro (DTE FTUI) • IPK Kumulatif: <strong className="text-blue-600">3.60 / 4.00</strong>
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
                  {lang === "id"
                    ? "Mempelajari dasar-dasar sistem komputer secara menyeluruh, mulai dari Pemrograman Berorientasi Objek (Java), Struktur Data & Algoritma, Arsitektur Komputer (MIPS), Bahasa C, Basis Data (PostgreSQL), Big Data (Hadoop), hingga Keamanan Jaringan."
                    : "Pursuing coursework across Computer Systems Engineering: Object-Oriented Programming (Java), Data Structures & Algorithms, Computer Architecture (MIPS), C Programming, Relational Databases (PostgreSQL), Big Data (Hadoop), and Network Security."}
                </p>
              </div>

              {/* Milestone 02: IME FTUI (Bendahara Bidang RETRO) */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5 font-mono text-xs">
                  <span className="text-slate-600 font-semibold">2025</span>
                  <span className="text-slate-500">DTE FTUI</span>
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 mb-0.5">
                  Ikatan Mahasiswa Elektro (IME FTUI)
                </h3>
                <p className="font-sans text-xs font-semibold text-blue-600 mb-3">
                  {lang === "id" ? "Bendahara Bidang RETRO (Rohani Islam Elektro)" : "Treasurer of RETRO Division (Rohani Islam Elektro)"}
                </p>
                <ul className="text-xs sm:text-sm text-slate-600 space-y-1.5 list-disc list-inside text-justify">
                  {lang === "id" ? (
                    <>
                      <li>Mengelola pencatatan keuangan, arus kas, serta pemasukan dan pengeluaran dana untuk program kerja Bidang RETRO IME FTUI.</li>
                      <li>Menyusun rencana anggaran biaya untuk kegiatan kerohanian, kajian rutin, serta program sosial mahasiswa Departemen Teknik Elektro UI.</li>
                      <li>Membuat laporan keuangan Bidang RETRO secara rapi dan transparan agar setiap penggunaan dana mudah dipertanggungjawabkan.</li>
                    </>
                  ) : (
                    <>
                      <li>Managed division bookkeeping, cash flow, and income/expense tracking across programs in the RETRO Division of IME FTUI.</li>
                      <li>Planned and allocated event budgets for student fellowship discussions, community outreach, and character-building initiatives.</li>
                      <li>Prepared clear and transparent financial accountability reports for the executive board of IME FTUI.</li>
                    </>
                  )}
                </ul>
              </div>

              {/* Milestone 03: PSB FTUI */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5 font-mono text-xs">
                  <span className="text-slate-600 font-semibold">FEBRUARI 2025</span>
                  <span className="text-slate-500">FTUI</span>
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 mb-0.5">
                  Pelepasan Sarjana Baru (PSB FTUI)
                </h3>
                <p className="font-sans text-xs font-semibold text-blue-600 mb-3">
                  {lang === "id" ? "Divisi K3 (Keselamatan & Keamanan)" : "Safety & Security Division (K3)"}
                </p>
                <ul className="text-xs sm:text-sm text-slate-600 space-y-1.5 list-disc list-inside text-justify">
                  {lang === "id" ? (
                    <>
                      <li>Menyiapkan jalur evakuasi dan prosedur keamanan lokasi acara Pelepasan Sarjana Baru FTUI.</li>
                      <li>Ikut mengatur alur keluar-masuk serta kerumunan lebih dari 500 wisudawan dan tamu undangan agar tetap tertib.</li>
                      <li>Menjaga seluruh rangkaian acara berjalan aman, lancar, dan tanpa kendala.</li>
                    </>
                  ) : (
                    <>
                      <li>Formulated venue emergency evacuation procedures and safety logistics for FTUI Graduation Ceremonies.</li>
                      <li>Supervised crowd control protocols for 500+ graduating students and invited family guests.</li>
                      <li>Ensured smooth zero-incident ceremonial operations in coordination with faculty security.</li>
                    </>
                  )}
                </ul>
              </div>

            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 06: CONTACT (WARM & BRIGHT CALLOUT)
           ========================================================================= */}
        <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="rounded-3xl border border-blue-200/80 bg-gradient-to-br from-white via-white to-blue-50/70 p-6 sm:p-12 shadow-sm">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold block mb-2">
                {lang === "id" ? "Kontak" : "Get in Touch"}
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
                {lang === "id"
                  ? "Terbuka untuk Diskusi & Peluang Kerja Sama"
                  : "Let's Connect and Collaborate"}
              </h2>
              <p className="font-sans text-sm sm:text-base text-slate-600 mb-7 leading-relaxed text-justify">
                {lang === "id"
                  ? "Saat ini saya terbuka untuk peluang magang di bidang Software Engineering maupun Data Engineering, kolaborasi proyek, atau sekadar ngobrol santai seputar teknologi."
                  : "I am currently open to software engineering and data engineering internship opportunities, project collaborations, or technical discussions."}
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-6">
                <a
                  href={SOCIAL_LINKS.email}
                  className="px-5 sm:px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-bold transition-colors flex items-center gap-2 shadow-sm"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>rifqiitsnain7@gmail.com</span>
                </a>

                <button
                  onClick={handleCopyEmail}
                  className="px-4 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700 font-medium transition-colors"
                >
                  {copiedEmail ? (lang === "id" ? "Tersalin ke Clipboard!" : "Copied!") : (lang === "id" ? "Salin Email" : "Copy Email")}
                </button>
              </div>

              {/* Privacy Notice for CV */}
              <div className="p-4 rounded-xl bg-white border border-slate-200 mb-7 font-mono text-xs text-slate-600">
                <span className="text-blue-600 font-bold block mb-1">
                  {lang === "id" ? "PERMINTAAN CV & TRANSKRIP" : "OFFICIAL CV & CREDENTIAL ACCESS"}
                </span>
                <span className="leading-relaxed">
                  {lang === "id"
                    ? "Untuk keperluan rekrutmen atau magang, CV lengkap dan transkrip akademik bisa langsung diminta lewat email di atas."
                    : "Official Curriculum Vitae (CV) and academic transcripts are provided upon direct email request for recruitment inquiries."}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-slate-200 text-xs font-mono text-slate-600">
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 font-medium transition-colors"
                >
                  LinkedIn
                </a>
                <span className="text-slate-300">•</span>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 font-medium transition-colors"
                >
                  Instagram
                </a>
                <span className="text-slate-300">•</span>
                <a
                  href={`tel:${SOCIAL_LINKS.phone}`}
                  className="hover:text-blue-600 font-medium transition-colors"
                >
                  {SOCIAL_LINKS.phone}
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* =========================================================================
          FOOTER
         ========================================================================= */}
      <footer className="border-t border-slate-200 bg-white py-8 text-xs font-mono text-slate-500">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-slate-900 font-semibold">Muhamad Rifqi Fadil Itsnain</span>
            <span>•</span>
            <span>Teknik Komputer Universitas Indonesia</span>
          </div>
          <div className="text-[11px]">
            Built with React • Next.js • Tailwind CSS
          </div>
        </div>
      </footer>

      {/* =========================================================================
          PROJECT DETAILS MODAL
         ========================================================================= */}
      {activeProjectModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/50 backdrop-blur-sm"
          onClick={() => setActiveProjectModal(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] flex flex-col bg-white border border-slate-200 rounded-2xl shadow-2xl relative my-auto overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex-shrink-0 p-5 sm:p-6 pb-4 border-b border-slate-200 flex items-start justify-between gap-4 bg-slate-50/60">
              <div>
                <span className="font-mono text-[10px] text-blue-600 font-bold uppercase tracking-widest block mb-1">
                  {lang === "id" ? "DETAIL PROYEK" : "PROJECT DETAILS"}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 font-mono text-[11px] text-slate-600">
                  {activeProjectModal.badge[lang]}
                </span>
              </div>
              <button
                onClick={() => setActiveProjectModal(null)}
                className="w-8 h-8 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center transition-colors"
                aria-label="Tutup modal"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-2 leading-snug">
                  {activeProjectModal.title[lang]}
                </h3>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {activeProjectModal.tech.map((t) => (
                    <span key={t} className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-mono">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Documentation Files */}
                {activeProjectModal.docs.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 space-y-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-700 block">
                      {lang === "id" ? "Dokumen Proyek Tersedia:" : "Project Documentation:"}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeProjectModal.docs.map((doc) => (
                        <div key={doc.url} className="flex flex-wrap items-center gap-1.5">
                          <button
                            onClick={() => setActiveDocPreview({ projectTitle: activeProjectModal.title[lang], doc })}
                            className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs transition-colors flex items-center gap-1.5 shadow-sm"
                          >
                            <span>{doc.label[lang]}</span>
                            <span className="text-[10px] text-blue-100">({doc.meta[lang]})</span>
                          </button>
                          <a
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-mono text-[11px] transition-colors flex items-center gap-1"
                          >
                            <span>{lang === "id" ? "Unduh" : "Open"}</span>
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Project Image */}
              <div
                onClick={() => setActiveImageLightbox({
                  src: activeProjectModal.image,
                  title: activeProjectModal.title[lang],
                  caption: activeProjectModal.imageCaption[lang]
                })}
                className="group relative aspect-video w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-50 cursor-pointer"
              >
                <img
                  src={activeProjectModal.image}
                  alt={activeProjectModal.imageCaption[lang]}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <div className="absolute inset-x-0 bottom-0 px-3 py-1.5 bg-white/90 backdrop-blur-sm border-t border-slate-200 flex items-center justify-between text-[10px] font-mono text-slate-600">
                  <span className="truncate">{activeProjectModal.imageCaption[lang]}</span>
                  <span className="text-blue-600 font-semibold flex-shrink-0 ml-2">{lang === "id" ? "Perbesar ↗" : "Zoom ↗"}</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 mb-2">
                  {lang === "id" ? "Cara Kerja & Arsitektur" : "System Architecture"}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed p-4 rounded-xl bg-slate-50 border border-slate-200 text-justify">
                  {activeProjectModal.documentation[lang].architecture}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 mb-2">
                  {lang === "id" ? "Peran & Kontribusi Saya" : "My Contribution"}
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed p-4 rounded-xl bg-blue-50/40 border border-blue-100 text-justify">
                  {activeProjectModal.documentation[lang].contribution}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 mb-2">
                  {lang === "id" ? "Tantangan & Solusi" : "Challenges & Solutions"}
                </h4>
                <ul className="text-xs sm:text-sm text-slate-600 space-y-1.5 list-disc list-inside text-justify">
                  {activeProjectModal.documentation[lang].keyChallenges.map((c, i) => (
                    <li key={i} className="leading-relaxed">{c}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 mb-2">
                  {lang === "id" ? "Hasil yang Dibuat" : "Deliverables"}
                </h4>
                <ul className="text-xs sm:text-sm text-slate-600 space-y-1.5 list-disc list-inside text-justify">
                  {activeProjectModal.documentation[lang].deliverables.map((d, i) => (
                    <li key={i} className="leading-relaxed">{d}</li>
                  ))}
                </ul>
              </div>

              {activeProjectModal.documentation[lang].metrics && (
                <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-slate-700 font-mono">
                  <strong className="text-blue-700">{lang === "id" ? "Pencapaian: " : "Highlight: "}</strong>
                  {activeProjectModal.documentation[lang].metrics}
                </div>
              )}
            </div>

            <div className="flex-shrink-0 p-4 sm:p-5 border-t border-slate-200 flex items-center justify-between bg-slate-50/60">
              <span className="text-xs font-mono text-slate-500">
                {lang === "id" ? "Terverifikasi dari Dokumen Proyek" : "Verified Project Documentation"}
              </span>
              <button
                onClick={() => setActiveProjectModal(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-blue-600 text-white font-mono font-semibold text-xs transition-colors"
              >
                {lang === "id" ? "Tutup" : "Close"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          EMBEDDED PDF VIEWER MODAL
         ========================================================================= */}
      {activeDocPreview && (
        <div
          className="fixed inset-0 z-[60] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setActiveDocPreview(null)}
        >
          <div
            className="w-full max-w-5xl h-[90vh] flex flex-col bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex-shrink-0 px-4 sm:px-6 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-mono text-[10px] font-bold text-blue-600 uppercase tracking-widest">
                    {lang === "id" ? "DOKUMENTASI PROYEK" : "PROJECT DOCUMENTATION"}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 font-mono text-[10px] text-slate-600">
                    {activeDocPreview.doc.meta[lang]}
                  </span>
                </div>
                <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 truncate max-w-[65vw]">
                  {activeDocPreview.projectTitle} - {activeDocPreview.doc.label[lang]}
                </h3>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <a
                  href={activeDocPreview.doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-semibold transition-colors flex items-center gap-1.5"
                >
                  <span>{lang === "id" ? "Buka Tab Baru / Unduh" : "Open / Download PDF"}</span>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
                <button
                  onClick={() => setActiveDocPreview(null)}
                  className="w-8 h-8 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center transition-colors"
                  aria-label="Tutup dokumen"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-100 relative">
              <iframe
                src={`${activeDocPreview.doc.url}#view=FitH`}
                title={activeDocPreview.doc.label[lang]}
                className="w-full h-full border-0"
              />
            </div>

            <div className="flex-shrink-0 px-4 py-2 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span>
                {lang === "id"
                  ? "Jika preview PDF tidak muncul di browser HP, klik 'Buka Tab Baru / Unduh' di kanan atas."
                  : "If PDF preview doesn't render on mobile, click 'Open / Download PDF' above."}
              </span>
              <button
                onClick={() => setActiveDocPreview(null)}
                className="text-slate-700 hover:text-slate-900 font-semibold underline ml-3 flex-shrink-0"
              >
                {lang === "id" ? "Tutup" : "Close"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          FULL-SIZE IMAGE LIGHTBOX MODAL
         ========================================================================= */}
      {activeImageLightbox && (
        <div
          className="fixed inset-0 z-[70] bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveImageLightbox(null)}
        >
          <div
            className="w-full max-w-5xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 sm:px-6 py-3 border-b border-slate-200 flex items-center justify-between gap-4 bg-slate-50">
              <div className="min-w-0">
                <span className="font-mono text-[10px] font-bold text-blue-600 uppercase tracking-widest block">
                  {lang === "id" ? "PRATINJAU VISUAL PROYEK" : "PROJECT VISUAL PREVIEW"}
                </span>
                <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 truncate">
                  {activeImageLightbox.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveImageLightbox(null)}
                className="w-8 h-8 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center transition-colors flex-shrink-0"
                aria-label="Tutup gambar"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-3 sm:p-5 bg-slate-100 flex items-center justify-center max-h-[75vh]">
              <img
                src={activeImageLightbox.src}
                alt={activeImageLightbox.caption}
                className="max-h-[70vh] w-auto object-contain rounded-lg shadow-sm"
              />
            </div>
            <div className="px-4 sm:px-6 py-2.5 border-t border-slate-200 bg-slate-50 text-xs font-mono text-slate-600 flex items-center justify-between gap-4">
              <span className="truncate">{activeImageLightbox.caption}</span>
              <button
                onClick={() => setActiveImageLightbox(null)}
                className="text-slate-800 hover:text-blue-600 font-semibold underline flex-shrink-0"
              >
                {lang === "id" ? "Tutup" : "Close"}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
