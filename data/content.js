/* Sitenin tüm metin içeriği bu dosyadadır. Değiştirmek için yalnızca burayı düzenle.
   Her metin iki dilde yazılır: { tr: "...", en: "..." }
   Yayın listesi data/publications.js dosyasından gelir (Scholar CSV + ORCID DOI'leri; bkz. tools/build_publications.py).
   Atıf sayıları data/metrics.js dosyasındadır. */
const CE = { tr: "Bilgisayar Mühendisliği Bölümü Lisans Programı", en: "Department of Computer Engineering, Undergraduate Programme" };
const EEE = { tr: "Elektrik-Elektronik Mühendisliği Bölümü Lisans Programı", en: "Electrical and Electronic Engineering, Undergraduate Programme" };
window.SITE = {
  name: "Ömer Emin Çınar",
  photo: "assets/foto.jpg", // Fotoğraf eklemek için: dosyayı assets/ klasörüne koy ve örn. "assets/foto.jpg" yaz. Boş kalırsa baş harfler gösterilir.
  email: "omeremin.cinar@erdogan.edu.tr",
  emails: ["omeremin.cinar@erdogan.edu.tr", "ocinar01@qub.ac.uk"], // İletişim bölümünde gösterilenler
  orcid: "0000-0002-4422-4482",

  title: { tr: "Dr. Öğr. Üyesi", en: "Assistant Professor" },
  titleShort: { tr: "Dr. Öğr. Üyesi", en: "Asst. Prof." }, // tarayıcı sekmesinde görünen unvan
  // Her satır: kurum adı (url ile köprülenir) + birim bilgisi
  affiliation: [
    { url: "https://avesis.erdogan.edu.tr/omeremin.cinar",
      inst: { tr: "Recep Tayyip Erdoğan Üniversitesi", en: "Recep Tayyip Erdoğan University" },
      unit: { tr: "Mühendislik ve Mimarlık Fakültesi · Bilgisayar Mühendisliği Bölümü", en: "Faculty of Engineering and Architecture · Department of Computer Engineering" } },
    { url: "https://pure.qub.ac.uk/en/persons/omer-emin-cinar/",
      inst: { tr: "Queen's University Belfast", en: "Queen's University Belfast" },
      unit: { tr: "School of Electronics, Electrical Engineering and Computer Science", en: "School of Electronics, Electrical Engineering and Computer Science" } }
  ],
  tagline: {
    tr: "Artırılmış ve sanal gerçeklik · insan-bilgisayar etkileşimi · yapay zekâ · doğal dil işleme · makine öğrenmesi",
    en: "Augmented and virtual reality · human-computer interaction · artificial intelligence · natural language processing · machine learning"
  },
  office: {
    tr: "Recep Tayyip Erdoğan Üniversitesi, Zihni Derin Yerleşkesi, Mühendislik ve Mimarlık Fakültesi, Bilgisayar Mühendisliği Bölümü, F-308, 53100 Rize",
    en: "Recep Tayyip Erdoğan University, Zihni Derin Campus, Faculty of Engineering and Architecture, Department of Computer Engineering, F-308, 53100 Rize, Türkiye"
  },

  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/omeremincinar/" },
    { label: "ORCID", url: "https://orcid.org/0000-0002-4422-4482" },
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=RjI84SwAAAAJ" },
    { label: "Scopus", url: "https://www.scopus.com/authid/detail.uri?authorId=58072678100" },
    { label: "Web of Science", url: "https://www.webofscience.com/wos/author/record/MVV-2061-2025" },
    { label: "ResearchGate", url: "https://www.researchgate.net/profile/Omer-Emin-Cinar" },
    { label: "YÖK Akademik", url: "https://akademik.yok.gov.tr/academician-details?authorGuidId=0C2EA398C5E65549" },
    { label: "GitHub", url: "https://github.com/omerecinar" },
    { label: "AVESİS", url: "https://avesis.erdogan.edu.tr/omeremin.cinar" },
    { label: "PURE", url: "https://pure.qub.ac.uk/en/persons/omer-emin-cinar/" }
  ],

  bio: {
    tr: [
      "Dr. Ömer Emin ÇINAR, Selçuk Üniversitesi Elektrik-Elektronik Mühendisliği Bölümü’nde lisans eğitimini 2018’de tamamladı. Aynı sene içinde Konya Teknik Üniversitesi Elektrik-Elektronik Mühendisliği Anabilim Dalı’nda başladığı yüksek lisans eğitimini Prof. Dr. Salih Güneş’in danışmanlığında yazdığı “Artırılmış Gerçeklik Teknolojisinin Temel Elektrik Devreleri Üzerinde Uygulanması” başlıklı tez ile 2020’de tamamladı. Ardından “Sanal ve Artırılmış Gerçeklik Teknolojileri” alanında doktora yapmak üzere Milli Eğitim Bakanlığı’nın YLSY (Yurtdışında Lisansüstü Öğrenim) bursunu almaya hak kazandı ve Birleşik Krallık’ta bulunan Queen’s University Belfast’ta School of Electronics, Electrical Engineering and Computer Science bünyesinde Prof. Dr. Karen Rafferty, Doç. Dr. David Cutting ve Prof. Dr. Hui Wang’in danışmanlığında yazdığı “Augmented Reality, Virtual Reality, and Artificial Intelligence to Enhance Programming Comprehension (Programlama Eğitiminin İyileştirilmesi için Artırılmış Gerçeklik, Sanal Gerçeklik ve Yapay Zekânın Kullanılması)” başlıklı tez ile 2024’te doktora derecesini aldı.",
      "Mart 2025’ten itibaren Recep Tayyip Erdoğan Üniversitesi Bilgisayar Mühendisliği Bölümü Bilgisayar Donanımı Anabilim Dalı’nda Doktor Öğretim Üyesi olarak akademik faaliyetlerine devam eden Dr. Çınar, Aalborg University - The Technical Faculty of IT and Design bünyesinde misafir öğretim üyesi olarak bulunmuştur. Haziran 2026’dan itibaren Queen’s University Belfast - School of Electronics, Electrical Engineering and Computer Science’ta da misafir öğretim üyesidir. Uluslararası hakemli dergilerde yayımlanmış makaleleri, konferans bildirileri ve bir kitabı (50 Soruda Artırılmış, Sanal ve Karma Gerçeklik) bulunan Dr. Çınar’ın başlıca araştırma alanları artırılmış ve sanal gerçeklik, insan-bilgisayar etkileşimi, yapay zekâ, doğal dil işleme ve makine öğrenmesidir."
    ],
    en: [
      "Dr. Ömer Emin Çınar completed his BSc in Electrical and Electronics Engineering at Selçuk University in 2018. In the same year he began his MSc in Electrical and Electronics Engineering at Konya Technical University, which he completed in 2020 with the thesis “Application of Augmented Reality Technology to Basic Electrical Circuits”, supervised by Prof. Salih Güneş. He was then awarded the Turkish Ministry of National Education's YLSY (Study Abroad) scholarship to pursue a PhD in virtual and augmented reality technologies, and received his PhD in 2024 from the School of Electronics, Electrical Engineering and Computer Science at Queen's University Belfast, UK, with the thesis “Augmented Reality, Virtual Reality, and Artificial Intelligence to Enhance Programming Comprehension”, supervised by Prof. Karen Rafferty, Assoc. Prof. David Cutting and Prof. Hui Wang.",
      "Since March 2025 he has been an Assistant Professor in the Computer Hardware Division of the Department of Computer Engineering at Recep Tayyip Erdoğan University. He has been a visiting scholar at the Technical Faculty of IT and Design, Aalborg University, and since June 2026 he has also been a visiting scholar at the School of Electronics, Electrical Engineering and Computer Science, Queen's University Belfast. He has published articles in international peer-reviewed journals, conference papers and a book (50 Soruda Artırılmış, Sanal ve Karma Gerçeklik). His main research interests are augmented and virtual reality, human-computer interaction, artificial intelligence, natural language processing and machine learning."
    ]
  },

  interests: [
    { tr: "Artırılmış ve sanal gerçeklik", en: "Augmented and virtual reality" },
    { tr: "İnsan-bilgisayar etkileşimi", en: "Human-computer interaction" },
    { tr: "Yapay zekâ", en: "Artificial intelligence" },
    { tr: "Doğal dil işleme", en: "Natural language processing" },
    { tr: "Makine öğrenmesi", en: "Machine learning" }
  ],

  positions: [
    { years: "2025 –", tr: "Dr. Öğretim Üyesi, RTEÜ Bilgisayar Mühendisliği Bölümü, Bilgisayar Donanımı Anabilim Dalı", en: "Assistant Professor, RTEU Department of Computer Engineering, Computer Hardware Division" },
    { years: "2025 –", tr: "Müdür Yardımcısı, RTEÜ Uzaktan Eğitim Uygulama ve Araştırma Merkezi", en: "Deputy Director, RTEU Distance Education Application and Research Center" },
    { years: "2026 –", tr: "Misafir Öğretim Üyesi, Queen's University Belfast, School of EEECS", en: "Visiting Scholar, Queen's University Belfast, School of EEECS" },
    { years: "2026", tr: "Misafir Öğretim Üyesi, Aalborg University, Department of Architecture, Design and Media Technology", en: "Visiting Scholar, Aalborg University, Department of Architecture, Design and Media Technology" }
  ],

  education: [
    { years: "2021 – 2024", tr: "Doktora, Elektrik-Elektronik Mühendisliği, Queen's University Belfast. Tez: Augmented Reality, Virtual Reality, and Artificial Intelligence to Enhance Programming Comprehension", en: "PhD, Electrical and Electronics Engineering, Queen's University Belfast. Thesis: Augmented Reality, Virtual Reality, and Artificial Intelligence to Enhance Programming Comprehension" },
    { years: "2018 – 2020", tr: "Yüksek Lisans, Elektrik-Elektronik Mühendisliği, Konya Teknik Üniversitesi. Tez: Artırılmış Gerçeklik Teknolojisinin Temel Elektrik Devreleri Üzerinde Uygulanması", en: "MSc, Electrical and Electronics Engineering, Konya Technical University. Thesis: Application of Augmented Reality Technology to Basic Electrical Circuits" },
    { years: "2013 – 2018", tr: "Lisans, Elektrik-Elektronik Mühendisliği, Selçuk Üniversitesi", en: "BSc, Electrical and Electronics Engineering, Selçuk University" }
  ],

  awards: [
    { years: "2026", tr: "Sözel Bildiri İkincilik Ödülü — 5. Uluslararası 11. Ulusal Yoğun Bakım Hemşireliği Kongresi, Antalya", en: "Second Award for Oral Presentation — 5th International & 11th National Intensive Care Nursing Congress, Antalya" },
    { years: "2024", tr: "En İyi Poster Ödülü — 8th International Conference on Human Computer Interaction Theory and Applications (HUCAPP/VISIGRAPP), Roma, İtalya", en: "Best Poster Award — 8th International Conference on Human Computer Interaction Theory and Applications (HUCAPP/VISIGRAPP), Rome, Italy" },
    { years: "2023", tr: "En İyi İkinci Poster Ödülü — EEECS Research Society Poster Presentation Competition, Queen’s University Belfast, Belfast, Birleşik Krallık", en: "Second Best Poster Award — EEECS Research Society Poster Presentation Competition, Queen’s University Belfast, Belfast, UK" },
    { years: "2021 – 2024", tr: "Yurt Dışı Lisansüstü Öğrenim Doktora Bursu (YLSY) — T.C. Millî Eğitim Bakanlığı", en: "Study Abroad Doctoral Scholarship (YLSY) — Ministry of National Education, Republic of Türkiye" }
  ],

  projects: [
    { years: "2024 – 2026", tr: "Dijital İkiz Temelli Akıllı Saldırı Tespit ve Savunma Sistemi (SİBER İKİZ)", en: "Digital-Twin-Based Intelligent Intrusion Detection and Defence System (SİBER İKİZ)", funder: { tr: "Savunma Sanayii Başkanlığı (SSB) · Akademik Danışman", en: "Presidency of Defence Industries (SSB) · Academic Advisor" } },
    { years: "2025 – 2026", tr: "Farklı Gerçeklikte Simülasyonla Eğitim Yöntemlerinin Hemşirelik Öğrencilerinin Trakeal Aspirasyon Becerilerine Etkisi: Randomize Kontrollü Çalışma", en: "Effect of Simulation Training in Different Realities on Nursing Students' Tracheal Aspiration Skills: A Randomised Controlled Trial", funder: { tr: "TÜBİTAK 3501 · Araştırmacı", en: "TÜBİTAK 3501 · Researcher" } },
    { years: "2025 – 2026", tr: "Derin Öğrenme Yaklaşımıyla Tarımda Yaprak Hastalıklarının Görüntü Tabanlı Tanısı", en: "Image-Based Diagnosis of Leaf Diseases in Agriculture with Deep Learning", funder: { tr: "RTEÜ BAP · Araştırmacı", en: "RTEÜ BAP · Researcher" } },
    { years: "2026", tr: "Görme Engelli Bireyler İçin Nesne Tanıma Uygulaması", en: "Object Recognition Application for Visually Impaired Individuals", funder: { tr: "TÜBİTAK 2209-A · Danışman", en: "TÜBİTAK 2209-A · Advisor" } }
  ],

  networks: [
    { years: "2026 –", tr: "COST Aksiyonu CA25117 – VIRtual worlds: Technology, Unity and Ethics (VirTUE), çalışma grubu üyesi (WG2: Virtual Worlds and AI; WG5: Applying Virtual Worlds for Good)", en: "COST Action CA25117 – VIRtual worlds: Technology, Unity and Ethics (VirTUE), working group member (WG2: Virtual Worlds and AI; WG5: Applying Virtual Worlds for Good)" }
  ],

  service: [
    { years: "2026", tr: "Oturum Başkanı — GRIVAPP 2026, Sanal, Artırılmış ve Karma Gerçeklik Oturumu, Marbella", en: "Session Chair — GRIVAPP 2026, Virtual, Augmented and Mixed Reality session, Marbella" },
    { years: "2026", tr: "Panelist / Dış Danışman — TÜSEB A4 Proje Destek Programı", en: "Panelist / External Reviewer — TÜSEB A4 Research Grant Programme" },
    { years: "2026", tr: "Panelist / Dış Danışman — TÜBİTAK-BİDEB 2209-A", en: "Panelist / External Reviewer — TÜBİTAK-BİDEB 2209-A" },
    { years: "2026", tr: "Jüri Üyesi — 18. Uluslararası MEB Robot Yarışması, Serbest Proje Kategorisi, Antalya", en: "Jury Member — 18th International MoNE Robot Competition, Free Project Category, Antalya" },
    { years: "2025", tr: "Jüri Üyesi — 17. Uluslararası MEB Robot Yarışması, Serbest Proje Kategorisi, Kayseri", en: "Jury Member — 17th International MoNE Robot Competition, Free Project Category, Kayseri" },
    { years: "2025", tr: "Proje Hakemi — TÜBİTAK-TEYDEB 1501 Sanayi Ar-Ge Projesi", en: "Project Reviewer — TÜBİTAK-TEYDEB 1501 Industrial R&D Project" },
    { years: "2025", tr: "Proje Hakemi — Karadeniz Teknik Üniversitesi BAP", en: "Project Reviewer — Karadeniz Technical University BAP" },
    { years: "2025", tr: "Gözlemci Panelist — TÜBİTAK-ARDEB Elektronik MEMS Paneli", en: "Observer Panelist — TÜBİTAK-ARDEB Electronics MEMS Panel" }
  ],

  talks: [
    { years: "2026", tr: "“Artırılmış, Sanal ve Karma Gerçeklik” Söyleşisi, TÜBİTAK Bilim Söyleşileri Programı, Of Fen Lisesi, Trabzon, Türkiye", en: "“Augmented, Virtual and Mixed Reality” talk, TÜBİTAK Science Talks Programme, Of Science High School, Trabzon, Türkiye" },
    { years: "2026", tr: "“Artırılmış, Sanal ve Karma Gerçeklik” Söyleşisi, TÜBİTAK Bilim Söyleşileri Programı, Rabia Hatun Kız Anadolu İmam Hatip Lisesi, Rize, Türkiye", en: "“Augmented, Virtual and Mixed Reality” talk, TÜBİTAK Science Talks Programme, Rabia Hatun Girls' Anatolian Imam Hatip High School, Rize, Türkiye" },
    { years: "2026", url: "https://www.youtube.com/watch?v=1VKn3-VV4L0&t=12s", tr: "“Sağlıkta Yapay Zekâ” Söyleşisi, TRT Trabzon Radyosu – Hayatın İçinden Programı, Trabzon, Türkiye", en: "“AI in Healthcare” interview, TRT Trabzon Radio – Hayatın İçinden programme, Trabzon, Türkiye" },
    { years: "2024", tr: "“AR/VR Applications for Improving Comprehension of Abstract Programming Concepts” Semineri, Queen’s University Belfast, Belfast, Birleşik Krallık", en: "“AR/VR Applications for Improving Comprehension of Abstract Programming Concepts” seminar, Queen’s University Belfast, Belfast, UK" }
  ],

  teaching: {
    groups: [
      { title: { tr: "Ders sorumlusu", en: "Course instructor" },
        uni: { tr: "Recep Tayyip Erdoğan Üniversitesi", en: "Recep Tayyip Erdoğan University" },
        terms: [
        { title: { tr: "2026–2027 Güz Dönemi", en: "Fall 2026–2027" }, items: [
          { code: "CEN303", name: { tr: "Web Mobil Programlama", en: "Web and Mobile Programming" }, dept: CE, year: 3 },
          { code: "CEN417", name: { tr: "Natural Language Processing", en: "Natural Language Processing" }, dept: CE, year: 4 },
          { code: "CEN401", name: { tr: "Bitirme Tezi 1", en: "Graduation Thesis 1" }, dept: CE, year: 4 }
        ]},
        { title: { tr: "2025–2026 Bahar Dönemi", en: "Spring 2025–2026" }, items: [
          { code: "CEN210", name: { tr: "İşletim Sistemleri", en: "Operating Systems" }, dept: CE, year: 2 },
          { code: "CEN304", name: { tr: "Sinyaller ve Sistemler", en: "Signals and Systems" }, dept: CE, year: 3 },
          { code: "CEN402", name: { tr: "Bitirme Tezi 2", en: "Graduation Thesis 2" }, dept: CE, year: 4 },
          { code: "ÜSİ402", name: { tr: "Üniversite-Sektör İşbirliği Deneyimi", en: "University–Industry Collaboration Experience" }, dept: CE, year: 4 }
        ]},
        { title: { tr: "2025–2026 Güz Dönemi", en: "Fall 2025–2026" }, items: [
          { code: "CEN109", name: { tr: "Fundamental Information Technologies", en: "Fundamental Information Technologies" }, dept: CE, year: 1 },
          { code: "CEN417", name: { tr: "Natural Language Processing", en: "Natural Language Processing" }, dept: CE, year: 4 },
          { code: "CEN401", name: { tr: "Bitirme Tezi 1", en: "Graduation Thesis 1" }, dept: CE, year: 4 }
        ]}
      ]},
      { title: { tr: "Ders asistanı", en: "Teaching assistant" },
        uni: { tr: "Queen's University Belfast", en: "Queen's University Belfast" },
        terms: [
        { title: { tr: "2022–2023 Güz Dönemi ve 2023–2024 Güz Dönemi", en: "Fall 2022–2023 and Fall 2023–2024" }, items: [
          { code: "ECS1001", name: { tr: "Embedded Systems", en: "Embedded Systems" }, dept: EEE, year: 1 }
        ]}
      ]}
    ]
  }
};
