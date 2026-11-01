export const subjectsData = [
  {
    id: "ipa",
    title: "Ilmu Pengetahuan Alam (IPA)",
    category: "Sains & Matematika",
    code: "IPA-SMP",
    color: "from-emerald-500 to-teal-700",
    lightBg: "bg-emerald-50",
    accentText: "text-emerald-700",
    badgeBorder: "border-emerald-200",
    icon: "Atom",
    description: "Eksplorasi keajaiban biologi, hukum fisika sederhana, serta misteri tata surya dan lingkungan hidup.",
    totalModules: 14,
    gradeLevel: "Kelas VII & VIII",
    modules: [
      {
        id: "ipa-mod-1",
        title: "Sistem Organisasi Kehidupan: Dari Sel hingga Organisme",
        grade: "Kelas VII",
        duration: "20 Menit",
        level: "Dasar",
        summary: "Memahami bagaimana unit terkecil kehidupan (sel) bekerja sama menyusun jaringan, organ, dan sistem organ pada tubuh manusia dan tumbuhan.",
        content: `
### Mengenal Sel sebagai Unit Terkecil Kehidupan
Pernahkah kamu membayangkan bagaimana tubuh kita yang begitu kompleks tersusun? Ibarat sebuah bangunan gedung pencakar langit yang tersusun dari ribuan batu bata, tubuh manusia, hewan, dan tumbuhan pun tersusun dari unit-unit mikroskopis yang disebut **sel**.

#### 1. Perbedaan Utama Sel Hewan dan Sel Tumbuhan
* **Dinding Sel**: Hanya dimiliki tumbuhan untuk memberi struktur kokoh dan kaku.
* **Kloroplas**: Pabrik fotosintesis pada tumbuhan yang mengandung klorofil hijau daun.
* **Vakuola**: Berukuran besar pada sel tumbuhan untuk menyimpan cadangan makanan dan cairan, sedangkan pada sel hewan sangat kecil atau tidak ada.
* **Membran Sel & Inti Sel (Nukleus)**: Dimiliki keduanya sebagai pintu gerbang zat dan pusat kendali seluruh aktivitas seluler.

#### 2. Tingkatan Organisasi Kehidupan
1. **Sel**: Unit struktural dan fungsional terkecil (Contoh: Sel saraf, sel darah).
2. **Jaringan**: Kumpulan sel dengan bentuk dan fungsi serupa (Contoh: Jaringan otot, floem, xilem).
3. **Organ**: Kumpulan berbagai jaringan yang melakukan fungsi spesifik (Contoh: Jantung, paru-paru, daun).
4. **Sistem Organ**: Kerja sama antar organ (Contoh: Sistem pencernaan, sistem peredaran darah).
5. **Organisme**: Satu individu utuh (Contoh: Seorang siswa SMP!).
        `,
        keyPoints: [
          "Robert Hooke pertama kali menemukan sel pada tahun 1665 saat mengamati sayatan gabus.",
          "Nukleus berfungsi sebagai otak sel yang menyimpan materi genetik (DNA).",
          "Mitokondria sering dijuluki 'The Powerhouse of the Cell' karena memproduksi energi ATP."
        ]
      },
      {
        id: "ipa-mod-2",
        title: "Zat dan Perubahannya: Wujud, Pemisahan Campuran & Suhu",
        grade: "Kelas VII",
        duration: "15 Menit",
        level: "Menengah",
        summary: "Kupas tuntas partikel padat, cair, gas, serta metode pemisahan filtrasi, kristalisasi, dan kromatografi dalam kehidupan sehari-hari.",
        content: `
### Membedakan Sifat Fisika dan Sifat Kimia
Di sekitar kita ada beragam zat materi. Materi adalah segala sesuatu yang mempunyai massa dan menempati ruang.

* **Zat Padat**: Bentuk dan volume tetap, partikel sangat rapat dan tidak bebas bergerak.
* **Zat Cair**: Bentuk berubah mengikuti wadah, volume tetap, partikel agak renggang dan dapat meluncur.
* **Zat Gas**: Bentuk dan volume berubah memenuhi ruangan, partikel sangat bebas dan bergerak acak.
        `,
        keyPoints: [
          "Perubahan fisika tidak menghasilkan zat baru (contoh: es mencair).",
          "Perubahan kimia menghasilkan zat baru dengan sifat berbeda (contoh: besi berkarat, kayu terbakar)."
        ]
      }
    ]
  },
  {
    id: "matematika",
    title: "Matematika Ceria",
    category: "Sains & Matematika",
    code: "MTK-SMP",
    color: "from-blue-600 to-indigo-700",
    lightBg: "bg-blue-50",
    accentText: "text-blue-700",
    badgeBorder: "border-blue-200",
    icon: "Calculator",
    description: "Pelajari aljabar, geometri bangun datar, dan pola bilangan dengan pendekatan logika yang mudah dicerna.",
    totalModules: 18,
    gradeLevel: "Kelas VII - IX",
    modules: [
      {
        id: "mtk-mod-1",
        title: "Keajaiban Teorema Pythagoras & Segitiga Istimewa",
        grade: "Kelas VIII",
        duration: "25 Menit",
        level: "Menengah",
        summary: "Rumus legendaris a² + b² = c² untuk menghitung sisi miring segitiga siku-siku serta aplikasinya di dunia nyata arsitektur.",
        content: `
### Konsep Dasar Teorema Pythagoras
Teorema Pythagoras menyatakan bahwa pada sebuah segitiga siku-siku, kuadrat sisi miring (hipotenusa) sama dengan jumlah kuadrat dari dua sisi lainnya yang saling tegak lurus.

Rumus Matematika:
**c² = a² + b²**
Di mana:
- **c** adalah hipotenusa (sisi miring terpanjang di hadapan sudut siku-siku 90°)
- **a** dan **b** adalah dua sisi penyiku segitiga.

#### Triple Pythagoras Populer yang Sering Muncul:
- (3, 4, 5) dan kelipatannya: (6, 8, 10), (9, 12, 15)
- (5, 12, 13)
- (7, 24, 25)
- (8, 15, 17)
        `,
        keyPoints: [
          "Hanya berlaku khusus pada segitiga siku-siku (sudut 90 derajat).",
          "Digunakan tukang bangunan kuno Mesir dan arsitek modern untuk memastikan sudut bangunan tegak lurus sempurna.",
          "Membantu navigasi laut dan satelit dalam kalkulasi jarak terdekat."
        ]
      }
    ]
  },
  {
    id: "informatika",
    title: "Informatika & Literasi Digital",
    category: "Teknologi",
    code: "INF-SMP",
    color: "from-cyan-500 to-blue-600",
    lightBg: "bg-cyan-50",
    accentText: "text-cyan-700",
    badgeBorder: "border-cyan-200",
    icon: "Cpu",
    description: "Berpikir komputasional, dasar pemrograman, keamanan internet, dan etika bermedia sosial cerdas.",
    totalModules: 12,
    gradeLevel: "Kelas VII, VIII, IX",
    modules: [
      {
        id: "inf-mod-1",
        title: "Berpikir Komputasional (Computational Thinking) 4 Pilar",
        grade: "Kelas VII",
        duration: "18 Menit",
        level: "Dasar",
        summary: "Dekonstruksi masalah rumit menjadi bagian kecil yang logis menggunakan Dekomposisi, Pola, Abstraksi, dan Algoritma.",
        content: `
### Apa Itu Berpikir Komputasional?
Computational Thinking bukan berarti kita harus menjadi seperti robot atau komputer! Ini adalah cara berpikir problem solving manusia yang sistematis agar solusi dapat dijalankan dengan efisien.

#### 4 Pilar Inti:
1. **Dekomposisi**: Memecah persoalan besar menjadi komponen-komponen kecil yang lebih mudah diselesaikan.
2. **Pengenalan Pola (Pattern Recognition)**: Mengamati kesamaan, tren, atau pola berulang dari masalah sebelumnya.
3. **Abstraksi**: Memfokuskan perhatian pada hal penting dan mengabaikan rincian yang tidak relevan.
4. **Perancangan Algoritma**: Menuliskan langkah demi langkah instruksi terurut yang jelas dan tidak ambigu.
        `,
        keyPoints: [
          "Bisa dipraktikkan dalam kehidupan sehari-hari (contoh: merapikan jadwal belajar, menyusun resep masakan).",
          "Merupakan fondasi utama sebelum belajar coding bahasa apapun.",
          "Membiasakan nalar logis dan terhindar dari keputusan impulsif."
        ]
      }
    ]
  },
  {
    id: "bahasa-inggris",
    title: "English for Young Explorers",
    category: "Bahasa",
    code: "ENG-SMP",
    color: "from-violet-500 to-purple-700",
    lightBg: "bg-purple-50",
    accentText: "text-purple-700",
    badgeBorder: "border-purple-200",
    icon: "Languages",
    description: "Percakapan percaya diri, greeting, descriptive text, narrative legends, dan kosakata harian santai.",
    totalModules: 16,
    gradeLevel: "Kelas VII & VIII",
    modules: [
      {
        id: "eng-mod-1",
        title: "Descriptive Text: Describing People, Places, and Wonders",
        grade: "Kelas VII",
        duration: "15 Menit",
        level: "Dasar",
        summary: "How to clearly describe someone's personality, physical appearance, and stunning tourist destinations using simple present tense.",
        content: `
### Generic Structure of Descriptive Text
When you want to describe your favorite teacher, best friend, or a breathtaking place like Bagendit Lake in Garut, you use Descriptive Text!

1. **Identification**: Introduces the subject to be described (Who or What is it?).
2. **Description**: Gives specific details such as qualities, appearance, colors, height, characteristics, and unique habits.

#### Language Features:
- Using Simple Present Tense (*is, am, are, has, have, plays*).
- Using rich adjectives (*friendly, humble, diligent, breathtaking, ancient*).
        `,
        keyPoints: [
          "Focus on one specific thing, person, or landmark.",
          "Use sensory words that invoke sight, hearing, and feelings.",
          "Do not forget subject-verb agreement (e.g. He is / They are)."
        ]
      }
    ]
  },
  {
    id: "bahasa-indonesia",
    title: "Bahasa & Sastra Indonesia",
    category: "Bahasa",
    code: "IND-SMP",
    color: "from-amber-500 to-red-600",
    lightBg: "bg-amber-50",
    accentText: "text-amber-700",
    badgeBorder: "border-amber-200",
    icon: "BookText",
    description: "Menulis teks fantasi, pidato persuasif, kaidah ejaan EYD V, dan apresiasi karya puisi remaja.",
    totalModules: 15,
    gradeLevel: "Kelas VII - IX",
    modules: [
      {
        id: "ind-mod-1",
        title: "Menyelami Teks Cerita Fantasi & Daya Imajinasi",
        grade: "Kelas VII",
        duration: "20 Menit",
        level: "Kreatif",
        summary: "Kembangkan imajinasi liar menjadi karya tulisan rapi dengan latar lintas ruang dan waktu yang memikat.",
        content: `
### Struktur Utama Cerita Fantasi
Cerita fantasi adalah cerita fiksi yang memuat unsur keajaiban, misteri, atau hal supranatural yang tidak dijumpai di alam nyata.

1. **Orientasi**: Pengenalan tokoh, watak, latar tempat, dan suasana cerita.
2. **Komplikasi**: Munculnya konflik atau masalah yang dihadapi tokoh utama hingga mencapai puncak ketegangan.
3. **Resolusi**: Penyelesaian dari konflik atau akhir perjalanan tokoh.
        `,
        keyPoints: [
          "Tokoh seringkali memiliki kesaktian atau kemampuan unik tak lazim.",
          "Latar dapat melintasi batas waktu masa lalu, kini, atau ribuan tahun di masa depan.",
          "Bahasa yang digunakan ekspresif, variatif, dan memakai majas personifikasi/hiperbola."
        ]
      }
    ]
  },
  {
    id: "ips",
    title: "Ilmu Pengetahuan Sosial (IPS)",
    category: "Sosial & Budaya",
    code: "IPS-SMP",
    color: "from-emerald-600 to-lime-700",
    lightBg: "bg-lime-50",
    accentText: "text-lime-800",
    badgeBorder: "border-lime-200",
    icon: "Globe",
    description: "Konektivitas keruangan nusantara, dinamika interaksi sosial, sejarah peradaban, dan literasi ekonomi kreatif.",
    totalModules: 12,
    gradeLevel: "Kelas VII & VIII",
    modules: [
      {
        id: "ips-mod-1",
        title: "Letak Geografis dan Keberagaman Hayati Indonesia",
        grade: "Kelas VII",
        duration: "15 Menit",
        level: "Dasar",
        summary: "Pengaruh letak astronomis dan geografis Nusantara terhadap iklim tropis, garis Wallace-Weber, dan perniagaan dunia.",
        content: `
### Posisi Strategis Indonesia di Mata Dunia
Secara astronomis, Indonesia berada pada 6° LU - 11° LS dan 95° BT - 141° BT, yang menjadikannya beriklim tropis dengan dua musim: kemarau dan penghujan.

Secara geografis diapit oleh 2 Samudra (Hindia dan Pasifik) dan 2 Benua (Asia dan Australia).
        `,
        keyPoints: [
          "Garis Wallace memisahkan fauna tipe Asiatis dan Peralihan.",
          "Garis Weber memisahkan fauna tipe Peralihan dan Australis.",
          "Kaya akan keanekaragaman rempah yang memicu jalur rempah bersejarah."
        ]
      }
    ]
  }
];
