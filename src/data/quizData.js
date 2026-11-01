export const quizData = {
  title: "Tantangan Kuis Cerdas PATARKID",
  subtitle: "Asah Nalar dan Uji Pemahaman Materi Pelajaran dengan Kuis Interaktif!",
  timePerQuestionSeconds: 30,
  questions: [
    {
      id: 1,
      subject: "Informatika",
      badge: "Berpikir Komputasional",
      question: "Ketika kamu memecah masalah besar yang rumit menjadi bagian-bagian yang lebih kecil dan mudah dikelola, pilar Computational Thinking manakah yang sedang kamu gunakan?",
      options: [
        { key: "A", text: "Abstraksi (Abstraction)" },
        { key: "B", text: "Dekomposisi (Decomposition)" },
        { key: "C", text: "Pengenalan Pola (Pattern Recognition)" },
        { key: "D", text: "Algoritma (Algorithm Design)" }
      ],
      correctKey: "B",
      explanation: "Tepat sekali! Dekomposisi adalah teknik memecah suatu masalah atau sistem yang rumit menjadi bagian-bagian yang lebih kecil sehingga lebih mudah dipahami dan diselesaikan satu demi satu.",
      points: 20
    },
    {
      id: 2,
      subject: "IPA",
      badge: "Biologi Sel",
      question: "Organel sel yang sering dijuluki sebagai 'The Powerhouse of the Cell' karena berperan sebagai produsen energi seluler (ATP) adalah...",
      options: [
        { key: "A", text: "Ribosom" },
        { key: "B", text: "Mitokondria" },
        { key: "C", text: "Badan Golgi" },
        { key: "D", text: "Vakuola" }
      ],
      correctKey: "B",
      explanation: "Benar! Mitokondria bertindak sebagai pabrik pembangkit energi utama dalam sel melalui proses respirasi seluler yang menghasilkan adenosin trifosfat (ATP).",
      points: 20
    },
    {
      id: 3,
      subject: "Matematika",
      badge: "Geometri Segitiga",
      question: "Diketahui sebuah segitiga siku-siku memiliki panjang dua sisi penyiku berturut-turut adalah 6 cm dan 8 cm. Berapakah panjang sisi miring (hipotenusa) segitiga tersebut?",
      options: [
        { key: "A", text: "9 cm" },
        { key: "B", text: "10 cm" },
        { key: "C", text: "12 cm" },
        { key: "D", text: "14 cm" }
      ],
      correctKey: "B",
      explanation: "Hebat! Berdasarkan rumus Pythagoras c² = a² + b² = 6² + 8² = 36 + 64 = 100. Maka c = √100 = 10 cm. Ini juga merupakan kelipatan dari triple Pythagoras dasar (3, 4, 5).",
      points: 20
    },
    {
      id: 4,
      subject: "Bahasa Inggris",
      badge: "Grammar & Vocab",
      question: "Which of the following sentences correctly describes a teacher using the Simple Present Tense?",
      options: [
        { key: "A", text: "Our teacher are very smart and patiently." },
        { key: "B", text: "Our teacher is very smart and teaches us with great patience." },
        { key: "C", text: "Our teacher teaching us yesterday enthusiastically." },
        { key: "D", text: "Our teacher have been very kindly." }
      ],
      correctKey: "B",
      explanation: "Very good! 'Our teacher' is a singular subject (he/she), so it uses the verb 'is' and 'teaches' with an -es suffix in the Simple Present Tense.",
      points: 20
    },
    {
      id: 5,
      subject: "IPS",
      badge: "Geografi Nusantara",
      question: "Garis khayal yang membatasi persebaran fauna tipe Asiatis (seperti gajah, badak, harimau) dengan tipe peralihan di Kepulauan Indonesia adalah garis...",
      options: [
        { key: "A", text: "Garis Wallace" },
        { key: "B", text: "Garis Weber" },
        { key: "C", text: "Garis Khatulistiwa" },
        { key: "D", text: "Garis Bujur 0° Greenwich" }
      ],
      correctKey: "A",
      explanation: "Mantap! Garis Wallace yang dinamai dari ilmuwan Alfred Russel Wallace memisahkan wilayah zoogeografi Asiatis di Indonesia bagian barat dengan zona Peralihan di Sulawesi dan Nusa Tenggara.",
      points: 20
    }
  ]
};
