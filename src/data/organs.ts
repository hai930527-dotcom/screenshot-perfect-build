export type Organ = {
  name: string;
  subtitle: string;
  summary: string;
  functions: string[];
  fact: string;
  x: number;
  y: number;
};
export const organs: Organ[] = [
  {
    name: "Hidung",
    subtitle: "Gerbang pertama perjalanan udara",
    summary:
      "Hidung merupakan pintu masuk utama udara ke sistem pernapasan. Rongga hidung menyiapkan udara sebelum diteruskan ke saluran pernapasan berikutnya.",
    functions: [
      "Menyaring debu dan partikel dengan rambut hidung serta mukus.",
      "Menghangatkan udara melalui pembuluh darah di rongga hidung.",
      "Melembapkan udara agar tidak mengiritasi saluran pernapasan.",
      "Mendeteksi aroma melalui reseptor olfaktori.",
    ],
    fact: "Rongga hidung memiliki konka yang memperluas permukaan kontak, sehingga udara dapat dihangatkan dan dilembapkan lebih efektif.",
    x: 262,
    y: 83,
  },
  {
    name: "Faring",
    subtitle: "Persimpangan udara dan makanan",
    summary:
      "Faring adalah saluran berotot di belakang rongga hidung dan mulut yang menghubungkan keduanya dengan laring dan esofagus.",
    functions: [
      "Menyalurkan udara dari rongga hidung menuju laring.",
      "Berperan dalam proses menelan.",
      "Mendukung pertahanan tubuh melalui jaringan tonsil.",
    ],
    fact: "Faring terbagi menjadi nasofaring, orofaring, dan laringofaring.",
    x: 301,
    y: 118,
  },
  {
    name: "Laring",
    subtitle: "Pelindung jalan napas dan pembentuk suara",
    summary:
      "Laring terletak di antara faring dan trakea. Struktur ini mengandung pita suara serta epiglotis yang membantu melindungi jalan napas.",
    functions: [
      "Menyalurkan udara ke trakea.",
      "Menghasilkan suara melalui getaran pita suara.",
      "Mencegah makanan masuk ke saluran napas saat menelan.",
    ],
    fact: "Epiglotis menutup pintu masuk laring saat menelan, bukan menutup esofagus.",
    x: 298,
    y: 164,
  },
  {
    name: "Trakea",
    subtitle: "Jalur utama menuju paru-paru",
    summary:
      "Trakea adalah tabung yang diperkuat cincin tulang rawan berbentuk C, menghubungkan laring dengan bronkus utama.",
    functions: [
      "Menjaga jalan napas tetap terbuka.",
      "Mengalirkan udara menuju bronkus.",
      "Mengangkut mukus dan partikel ke faring melalui gerakan silia.",
    ],
    fact: "Cincin tulang rawan berbentuk C memberi ruang bagi esofagus di belakang trakea saat menelan.",
    x: 298,
    y: 230,
  },
  {
    name: "Bronkus",
    subtitle: "Dua cabang menuju paru kanan dan kiri",
    summary:
      "Trakea bercabang menjadi bronkus kanan dan kiri. Bronkus kemudian bercabang lebih lanjut di dalam paru-paru.",
    functions: [
      "Mendistribusikan udara ke masing-masing paru.",
      "Menyalurkan udara ke cabang bronkus yang lebih kecil.",
      "Membantu membersihkan partikel melalui mukus dan silia.",
    ],
    fact: "Bronkus utama kanan lebih pendek, lebar, dan vertikal; benda asing lebih sering masuk ke sisi kanan.",
    x: 267,
    y: 304,
  },
  {
    name: "Bronkiolus",
    subtitle: "Cabang kecil pengatur aliran udara",
    summary:
      "Bronkiolus adalah cabang kecil saluran napas tanpa tulang rawan. Otot polos pada dindingnya mengatur aliran udara menuju bagian respiratorik.",
    functions: [
      "Mendistribusikan udara ke unit pertukaran gas.",
      "Mengatur resistensi jalan napas melalui otot polos.",
      "Menghubungkan bronkus dengan duktus dan kantung alveolar.",
    ],
    fact: "Penyempitan otot polos bronkiolus pada asma dapat meningkatkan hambatan aliran udara.",
    x: 375,
    y: 383,
  },
  {
    name: "Alveolus",
    subtitle: "Tempat pertukaran oksigen dan karbon dioksida",
    summary:
      "Alveolus adalah kantung udara mikroskopis berdinding tipis yang dikelilingi kapiler darah. Di sinilah pertukaran gas terjadi melalui difusi.",
    functions: [
      "Memindahkan oksigen dari udara alveolar ke darah.",
      "Memindahkan karbon dioksida dari darah ke udara alveolar.",
      "Menghasilkan surfaktan untuk mengurangi tegangan permukaan.",
    ],
    fact: "Membran alveolus–kapiler yang sangat tipis dan luas permukaan besar membuat difusi gas berlangsung efisien.",
    x: 211,
    y: 399,
  },
  {
    name: "Diafragma",
    subtitle: "Otot utama penggerak pernapasan",
    summary:
      "Diafragma adalah otot berbentuk kubah yang memisahkan rongga dada dan rongga perut. Gerakannya mengubah volume rongga dada.",
    functions: [
      "Berkontraksi dan mendatar saat inspirasi.",
      "Meningkatkan volume rongga dada sehingga udara masuk.",
      "Relaksasi dan melengkung ke atas saat ekspirasi tenang.",
    ],
    fact: "Diafragma dipersarafi nervus frenikus yang berasal dari segmen medula spinalis C3–C5.",
    x: 298,
    y: 471,
  },
];
