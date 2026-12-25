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
      id: "Mencari SOP medis dan membaca tanda kelelahan tenaga kesehatan",
      en: "Finding medical procedures and spotting burnout among health workers"
    },
    description: {
      id: "Di IGD, tenaga kesehatan harus cepat menemukan prosedur yang tepat. HealthAuth menjawab pertanyaan mereka dari dokumen SOP resmi, sekaligus memperkirakan risiko burnout dan lonjakan penyakit. Kami membuatnya sebagai tim Fantastic Four untuk Hackathon Nasional TechnoScape 2025.",
      en: "In an emergency room, staff need the right procedure quickly. HealthAuth answers their questions from official procedure documents, and also estimates burnout risk and disease surges. We built it as team Fantastic Four for the TechnoScape National Hackathon 2025."
    },
    image: "/projects/healthauth-home.png",
    imageCaption: {
      id: "Halaman Utama Aplikasi HealthAuth",
      en: "HealthAuth Application Home Page"
    },
    tech: ["Next.js 15", "Python FastAPI", "FAISS RAG", "Scikit-Learn", "Supabase", "Tailwind CSS"],
    docs: [
      {
        label: { id: "Presentasi Hackathon", en: "Hackathon Presentation" },
        url: "/docs/healthauth-presentation.pdf",
        meta: { id: "PDF • 13 slide", en: "PDF • 13 slides" }
      },
      {
        label: { id: "Proposal Hackathon", en: "Hackathon Proposal" },
        url: "/docs/healthauth-proposal.pdf",
        meta: { id: "PDF • 15 Hal", en: "PDF • 15 Pages" }
      }
    ],
    documentation: {
      id: {
        architecture: "Pertanyaan pengguna dicocokkan dengan dokumen SOP IGD memakai pencarian vektor FAISS, lalu dijawab hanya dari bagian yang ditemukan. Risiko burnout dihitung terpisah oleh model Scikit-Learn. Keduanya berjalan di FastAPI dan tampil di dua dashboard Next.js: satu untuk tenaga kesehatan, satu untuk pemerintah.",
        deliverables: [
          "API pencarian SOP yang menemukan dokumen dalam waktu di bawah 800 ms.",
          "Model Random Forest untuk risiko burnout dan potensi lonjakan penyakit.",
          "Aplikasi web dengan login dan tampilan berbeda untuk tiap peran."
        ],
        contribution: "Saya ikut merancang arsitektur sistem, menghubungkan dokumen panduan medis ke pencarian AI, dan membangun tampilan dashboard."
      },
      en: {
        architecture: "A question is matched against emergency room procedures with FAISS vector search, then answered only from the passages it finds. Burnout risk is calculated separately by a Scikit-Learn model. Both run on FastAPI and appear in two Next.js dashboards: one for health workers, one for government.",
        deliverables: [
          "A procedure search API that finds documents in under 800 ms.",
          "Random Forest models for burnout risk and possible disease surges.",
          "A web app with login and a different view for each role."
        ],
        contribution: "I helped design the system architecture, connected the medical guidelines to the AI search, and built dashboard screens."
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
    badge: { id: "Proyek Rekayasa Perangkat Lunak UI", en: "UI Systems Engineering Project" },
    tagline: {
      id: "Lampu lalu lintas yang bekerja seperti katup air",
      en: "Traffic lights that work like a water valve"
    },
    description: {
      id: "Saat galian menyempitkan jalan dari dua lajur menjadi satu, antreannya bisa mengunci persimpangan di belakangnya. KATUP menahan arus kendaraan sebelum sampai ke titik macet, seperti katup menahan air. Kami mengujinya dalam simulasi lalu lintas Eclipse SUMO.",
      en: "When roadworks narrow a street from two lanes to one, the queue can block the intersection behind it. KATUP holds traffic back before it reaches the bottleneck, the way a valve holds back water. We tested it in the Eclipse SUMO traffic simulator."
    },
    image: "/projects/katup.png",
    imageCaption: {
      id: "Tampilan Simulasi Lalu Lintas KATUP",
      en: "KATUP Urban Flow Microscopic Simulation Interface"
    },
    tech: ["Eclipse SUMO", "Python TraCI", "Multi-Agent Systems", "Netconvert", "Traffic Engineering"],
    docs: [
      {
        label: { id: "Presentasi Final", en: "Final Presentation" },
        url: "/docs/katup-presentation.pdf",
        meta: { id: "PDF • 32 slide", en: "PDF • 32 slides" }
      },
      {
        label: { id: "Laporan Teknis Final", en: "Final Engineering Report" },
        url: "/docs/katup-engineering-report.pdf",
        meta: { id: "PDF • 41 halaman", en: "PDF • 41 pages" }
      }
    ],
    documentation: {
      id: {
        architecture: "Tiga agen berbagi tugas. AgenPengamat membaca kepadatan kendaraan setiap detik, AgenKatup mengatur lampu hijau di simpang sebelumnya, dan AgenRute mengarahkan kendaraan ke jalan lain. Ketiganya ditulis dengan Python dan mengendalikan simulasi SUMO secara langsung lewat TraCI.",
        deliverables: [
          "Program pengendali tiga agen yang berjalan bersama simulasi SUMO.",
          "Pembuat peta jalan otomatis, lengkap dengan Kali Ciliwung dan area galian.",
          "Laporan teknis lima bab yang memuat pengujian dan evaluasinya."
        ],
        contribution: "Saya membangun jaringan jalan pertama yang dipakai untuk simulasi, membuat visual koridor jalannya, serta menulis Bab 4 laporan progres dan draf MoU.",
        metrics: "Rata-rata dari empat simulasi. Jumlah perjalanan yang selesai juga naik 60,3%."
      },
      en: {
        architecture: "Three agents share the work. AgenPengamat reads vehicle density every second, AgenKatup adjusts the green light at the intersection upstream, and AgenRute sends vehicles down other roads. All three are written in Python and control the SUMO simulation directly through TraCI.",
        deliverables: [
          "A three-agent controller that runs alongside the SUMO simulation.",
          "An automatic road map builder, including the Ciliwung river and the roadworks area.",
          "A five-chapter technical report covering the tests and results."
        ],
        contribution: "I built the first road network used in the simulation, created the visual road corridor, and wrote Chapter 4 of the progress report and a draft MoU.",
        metrics: "Average of four simulation runs. Completed trips also rose by 60.3%."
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
    badge: { id: "Proyek Akhir OOP FTUI", en: "OOP Final Project FTUI" },
    tagline: {
      id: "Game horor 2D tentang bertahan hidup di Desa Tumpang",
      en: "A 2D horror game about surviving in Desa Tumpang"
    },
    description: {
      id: "Pemain menjelajahi desa, mengatur stamina, dan bersembunyi supaya selamat. Game ini kami buat dengan Java dan LibGDX untuk proyek akhir Pemrograman Berorientasi Objek, dengan progres yang tersimpan online.",
      en: "Players explore a village, manage their stamina, and hide to stay alive. We made the game with Java and LibGDX for our object-oriented programming final project, with progress saved online."
    },
    image: "/projects/is-there-anyone-poster.jpg",
    imageCaption: {
      id: "Poster game Is There Anyone?",
      en: "Is There Anyone? game poster"
    },
    tech: ["Java 17", "LibGDX", "Spring Boot", "PostgreSQL", "Gradle"],
    docs: [
      {
        label: { id: "Slide Presentasi & Arsitektur", en: "Presentation & Architecture Deck" },
        url: "/docs/is-there-anyone-presentation.pdf",
        meta: { id: "PDF • 19 Slide", en: "PDF • 19 Slides" }
      }
    ],
    documentation: {
      id: {
        architecture: "Game berjalan di desktop dengan LibGDX, dan petanya disusun di Tiled. Login dan data save dikirim ke server Spring Boot, lalu disimpan di PostgreSQL. Dengan begitu, progres pemain tidak hanya ada di satu komputer.",
        deliverables: [
          "Game desktop Java yang siap dimainkan.",
          "Server untuk akun dan slot save.",
          "Presentasi 19 slide tentang arsitektur dan design pattern-nya."
        ],
        contribution: "Saya mengerjakan layar permainan, menu utama, perpindahan antar layar, dan kontrol pemain."
      },
      en: {
        architecture: "The game runs on desktop with LibGDX, and its maps were made in Tiled. Logins and saves go to a Spring Boot server and are stored in PostgreSQL, so a player’s progress is not tied to one computer.",
        deliverables: [
          "A Java desktop game that is ready to play.",
          "A server for accounts and save slots.",
          "A 19-slide presentation on the architecture and design patterns."
        ],
        contribution: "I worked on the gameplay screen, the main menu, the transitions between screens, and the player controls."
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
    badge: { id: "Proyek Sistem Basis Data FTUI", en: "Database Systems Project FTUI" },
    tagline: {
      id: "Tempat jual-beli dan ngobrol untuk mahasiswa UI",
      en: "A place for UI students to buy, sell, and talk"
    },
    description: {
      id: "Mahasiswa bisa menjual barang bekas, menawarkan jasa, dan berdiskusi di satu tempat. Barang yang dipesan ditahan selama 2 sampai 72 jam. Kalau transaksinya tidak jadi, barang itu otomatis tersedia lagi.",
      en: "Students can sell used items, offer services, and join discussions in one place. A reserved item is held for 2 to 72 hours. If the deal falls through, it becomes available again automatically."
    },
    image: "/projects/lapak-ui-katalog.png",
    imageCaption: {
      id: "Pencarian produk di katalog Lapak UI",
      en: "Product search in the Lapak UI catalog"
    },
    tech: ["Next.js 16", "TypeScript", "PostgreSQL", "Prisma ORM v7", "Redis", "TailwindCSS v4"],
    docs: [
      {
        label: { id: "Slide Presentasi & Skema DB", en: "Presentation & DB Schema" },
        url: "/docs/lapak-ui-presentation.pdf",
        meta: { id: "PDF • 12 Slide", en: "PDF • 12 Slides" }
      }
    ],
    documentation: {
      id: {
        architecture: "Aplikasinya dibuat dengan Next.js, dan datanya disimpan di PostgreSQL dalam 13 tabel. Batas waktu reservasi diatur oleh Redis, jadi server tidak perlu terus-menerus memeriksa database. Chat antara penjual dan pembeli berjalan real-time lewat Supabase.",
        deliverables: [
          "Marketplace dengan dashboard untuk pembeli, penjual, dan admin.",
          "Forum, wishlist, ulasan, dan chat di aplikasi yang sama.",
          "Presentasi rancangan database dan arsitekturnya."
        ],
        contribution: "Saya mengerjakan frontend bersama Yusri Sukur: katalog, halaman produk, pengelolaan jualan, wishlist, serta alur reservasi dan riwayat transaksi."
      },
      en: {
        architecture: "The app is built with Next.js and stores its data in 13 PostgreSQL tables. Redis handles the reservation time limits, so the server does not have to keep checking the database. Buyers and sellers chat in real time through Supabase.",
        deliverables: [
          "A marketplace with dashboards for buyers, sellers, and admins.",
          "A forum, wishlist, reviews, and chat in the same app.",
          "A presentation of the database design and architecture."
        ],
        contribution: "I worked on the frontend with Yusri Sukur: the catalog, product pages, listing management, wishlist, and the reservation and transaction history flow."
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
      id: "Prediksi Harga Komputer: Pipeline Machine Learning Regresi",
      en: "Automated Computer Price Prediction: Regression ML Pipeline"
    },
    category: "ai_data",
    highlight: {
      value: { id: "87,85%", en: "87.85%" },
      label: { id: "R² pada data uji, dari 100.000 data", en: "test R², from 100,000 rows" },
    },
    badge: { id: "Proyek Dasar Analitik Data UI", en: "Data Analytics Project UI" },
    tagline: {
      id: "Menebak harga komputer dari spesifikasinya",
      en: "Estimating a computer’s price from its specs"
    },
    description: {
      id: "Seberapa tepat harga komputer bisa ditebak dari spesifikasinya? Kami mencari jawabannya dengan 100.000 data komputer dan membandingkan lima model. Random Forest memberi hasil terbaik.",
      en: "How accurately can you guess a computer’s price from its specs? We looked for the answer using data on 100,000 computers and compared five models. Random Forest gave the best result."
    },
    image: "/projects/dad-pricing.png",
    imageCaption: {
      id: "Scatter Plot Aktual vs Prediksi Harga Komputer",
      en: "Actual vs Predicted Hardware Price Scatter Plot"
    },
    tech: ["Python", "Scikit-Learn", "Pandas", "Random Forest", "Ridge RFE", "GridSearchCV"],
    docs: [
      {
        label: { id: "Dek Analisis CRISP-DM & ML", en: "CRISP-DM & ML Analytics Deck" },
        url: "/docs/dad-computer-price-prediction.pdf",
        meta: { id: "PDF • 56 Slide", en: "PDF • 56 Slides" }
      }
    ],
    documentation: {
      id: {
        architecture: "Data awalnya punya 33 kolom. Harga dan RAM yang terlalu ekstrem kami batasi nilainya, bukan dihapus, supaya tidak ada data yang hilang. Setelah diolah menjadi 51 fitur, kami memilih 15 yang paling berpengaruh, lalu melatih lima model dengan 5-fold cross-validation.",
        deliverables: [
          "Data bersih berisi 100.000 baris dan 15 fitur terpilih.",
          "Model Random Forest yang sudah disetel.",
          "Presentasi 56 slide, dari eksplorasi data sampai pemeriksaan overfitting."
        ],
        contribution: "Saya mengerjakannya bersama Marshal Aufa Diliyana, Yusri Sukur, dan Zahir, mulai dari eksplorasi dan pembersihan data sampai pemilihan fitur dan evaluasi model.",
        metrics: "Rata-rata tebakannya meleset $157,13 pada data uji."
      },
      en: {
        architecture: "The original data had 33 columns. We capped extreme prices and RAM sizes instead of deleting them, so no rows were lost. After turning the data into 51 features, we picked the 15 most useful ones and trained five models with 5-fold cross-validation.",
        deliverables: [
          "A clean dataset with 100,000 rows and 15 selected features.",
          "A tuned Random Forest model.",
          "A 56-slide presentation, from data exploration to overfitting checks."
        ],
        contribution: "I worked on this with Marshal Aufa Diliyana, Yusri Sukur, and Zahir, from exploring and cleaning the data to selecting features and evaluating the models.",
        metrics: "On the test data, its guesses were off by $157.13 on average."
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
      id: "Mencari 10 teratas tanpa mengirim semua data",
      en: "Finding the top 10 without sending all the data"
    },
    description: {
      id: "Untuk mencari 10 data teratas, Hadoop biasanya mengirim semua data antar komputer lebih dulu. Di praktikum ini, setiap komputer menyaring 10 kandidatnya sendiri, jadi data yang dikirim berkurang lebih dari 99%. Saya juga memakai MapReduce untuk menganalisis log server web.",
      en: "To find the top 10 records, Hadoop would normally send all the data between machines first. In this lab, each machine picks its own 10 candidates, which cuts the data sent by more than 99%. I also used MapReduce to analyse web server logs."
    },
    image: "/projects/hadoop-log-analysis.png",
    imageCaption: {
      id: "Grafik Analisis Lalu Lintas Endpoint & Konsumsi Bandwidth Log Web Server",
      en: "Hadoop MapReduce Web Server Endpoint Hits & Bandwidth Analysis"
    },
    tech: ["Apache Hadoop 3.3.6", "HDFS", "Java MapReduce", "YARN", "Distributed Computing"],
    docs: [
      {
        label: { id: "Laporan Praktikum MapReduce", en: "MapReduce Lab Reports" },
        url: "/docs/hadoop-mapreduce-reports.pdf",
        meta: { id: "PDF • 15 Hal", en: "PDF • 15 Pages" }
      }
    ],
    documentation: {
      id: {
        architecture: "File besar dipecah dan disimpan di HDFS. Setiap Mapper hanya mengingat 10 data teratas dari bagiannya dengan TreeMap. Reducer kemudian menggabungkan semua kandidat dan menentukan 10 besar akhirnya.",
        deliverables: [
          "Program Mapper dan Reducer dalam Java.",
          "Dua laporan: pemrograman MapReduce dan analisis log.",
          "Hasil eksekusi di cluster beserta grafik perbandingannya."
        ],
        contribution: "Saya menulis seluruh kode Java MapReduce dan menyusun kedua laporannya."
      },
      en: {
        architecture: "Large files are split up and stored in HDFS. Each Mapper keeps only the top 10 records from its share, using a TreeMap. The Reducer then combines all the candidates and decides the final top 10.",
        deliverables: [
          "Mapper and Reducer programs in Java.",
          "Two reports: MapReduce programming and log analysis.",
          "Output from the cluster run, with comparison charts."
        ],
        contribution: "I wrote all the Java MapReduce code and both reports."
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
    badge: { id: "Proyek Akhir Teknologi Big Data", en: "Big Data Technology Final Project" },
    tagline: {
      id: "Menangkap transaksi mencurigakan saat sedang terjadi",
      en: "Catching suspicious transactions as they happen"
    },
    description: {
      id: "Sistem ini membaca transaksi, aktivitas klik, dan ulasan pembeli secara real-time. Kalau ada yang mencurigakan, dashboard langsung menyarankan tindakan, misalnya meminta OTP atau menahan transaksi. Semua datanya simulasi.",
      en: "The system reads transactions, clicks, and buyer reviews in real time. When something looks suspicious, the dashboard suggests what to do, such as asking for an OTP or holding the transaction. All of the data is simulated."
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
        architecture: "Data masuk lewat Apache Kafka dan langsung dibaca Spark. Spark mencari tiga tanda: transaksi beruntun yang terlalu cepat, nominal yang tiba-tiba melonjak, dan ulasan yang mengarah ke penipuan. Peringatan disimpan di MongoDB, riwayat di Parquet, dan keduanya tampil di dashboard Streamlit.",
        deliverables: [
          "Dashboard dengan empat tab: pemantauan langsung, saran tindakan, data historis, dan benchmark.",
          "Seluruh sistem bisa dijalankan dengan Docker Compose.",
          "Pada 1 juta baris, waktu query turun dari 39,7 menjadi 7,0 detik."
        ],
        contribution: "Saya membuat dashboard Streamlit dengan keempat tabnya, penyimpanan MongoDB, dan pembaca arsip Parquet. Bagian lainnya kami kerjakan bersama tim.",
        metrics: "Dari benchmark tim. Ukuran datanya juga 94,9% lebih kecil."
      },
      en: {
        architecture: "Data comes in through Apache Kafka and Spark reads it right away. Spark looks for three signs: purchases made too quickly in a row, amounts that suddenly jump, and reviews that hint at a scam. Alerts go to MongoDB, history goes to Parquet, and both appear on a Streamlit dashboard.",
        deliverables: [
          "A dashboard with four tabs: live monitoring, suggested actions, historical data, and benchmarks.",
          "The whole system runs with Docker Compose.",
          "On 1 million rows, query time fell from 39.7 to 7.0 seconds."
        ],
        contribution: "I built the Streamlit dashboard and its four tabs, the MongoDB storage, and the Parquet archive reader. The rest was team work.",
        metrics: "From the team’s benchmark. The data also takes up 94.9% less space."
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
    badge: { id: "Proyek Basis Data FTUI", en: "FTUI Database Project" },
    tagline: {
      id: "Pengumuman kampus yang tidak tertimbun di grup chat",
      en: "Campus announcements that don’t get buried in group chats"
    },
    description: {
      id: "Info beasiswa, magang, dan akademik Fakultas Teknik UI dikumpulkan di satu tempat dan dibagi per kanal. Admin bisa menerbitkan pengumuman, menandai yang penting, dan menyematkannya di atas.",
      en: "Scholarship, internship, and academic news from UI’s Faculty of Engineering, gathered in one place and sorted into channels. Admins can publish announcements, mark the important ones, and pin them to the top."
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
        architecture: "Tampilannya dibuat dengan React dan mengambil data dari server Express. Pengumuman disimpan di Apache Cassandra per kanal dan per bulan, dengan yang terbaru di atas, jadi satu feed bisa dibuka tanpa menggabungkan banyak tabel. Hanya admin yang sudah login yang bisa menerbitkan pengumuman.",
        deliverables: [
          "Aplikasi web dengan feed per kanal, tiga tingkat prioritas, dan mode gelap.",
          "Server dengan login admin dan pembatas permintaan.",
          "Dokumentasi skema, alur sistem, dan load testing."
        ],
        contribution: "Saya memperbarui halaman login, menyesuaikan tampilan feed, dan menambahkan tombol keluar. Saya juga menyesuaikan rate limit dan Docker Compose, serta ikut menyusun dokumentasi dan presentasi."
      },
      en: {
        architecture: "The interface is built with React and gets its data from an Express server. Announcements are stored in Apache Cassandra by channel and month, newest first, so a feed opens without joining several tables. Only logged-in admins can publish.",
        deliverables: [
          "A web app with a feed per channel, three priority levels, and dark mode.",
          "A server with admin login and request limiting.",
          "Documentation of the schema, system flow, and load testing."
        ],
        contribution: "I updated the login page, adjusted the feed, and added the sign-out button. I also adjusted the rate limit and Docker Compose settings, and helped with the documentation and presentation."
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
    items: ["PostgreSQL", "Prisma ORM v7", "Redis", "MongoDB", "Supabase", "MySQL"]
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
    items: ["TCP/IP Sockets", "Wireshark", "JWT", "Helmet", "Rate Limiting"]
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
