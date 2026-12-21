export const questions = [
  {
    question: "Apa fungsi utama rongga hidung dalam pernapasan?",
    options: [
      "Menukar oksigen dan karbon dioksida",
      "Menyaring, menghangatkan, dan melembapkan udara",
      "Menghasilkan surfaktan",
      "Mengatur kontraksi diafragma",
    ],
    answer: 1,
    explanation:
      "Mukus dan rambut hidung menyaring partikel, sedangkan pembuluh darah serta permukaan mukosa menghangatkan dan melembapkan udara.",
  },
  {
    question: "Manakah urutan jalur udara yang benar?",
    options: [
      "Hidung → laring → faring → trakea",
      "Hidung → trakea → faring → bronkus",
      "Hidung → faring → laring → trakea → bronkus",
      "Hidung → bronkus → trakea → laring",
    ],
    answer: 2,
    explanation:
      "Udara melewati hidung, faring, laring, trakea, bronkus, bronkiolus, lalu mencapai alveolus.",
  },
  {
    question: "Di mana pertukaran gas utama terjadi?",
    options: ["Trakea", "Faring", "Bronkus utama", "Alveolus"],
    answer: 3,
    explanation:
      "Oksigen dan karbon dioksida berdifusi melalui membran alveolus–kapiler mengikuti perbedaan tekanan parsial.",
  },
  {
    question: "Apa yang terjadi pada diafragma saat inspirasi?",
    options: [
      "Berkontraksi dan mendatar",
      "Relaksasi dan melengkung ke atas",
      "Menutup jalan napas",
      "Tidak bergerak",
    ],
    answer: 0,
    explanation:
      "Kontraksi diafragma menggerakkannya ke bawah dan meningkatkan volume rongga dada.",
  },
  {
    question: "Bagaimana tekanan intrapulmoner saat udara mulai masuk?",
    options: [
      "Lebih tinggi dari tekanan atmosfer",
      "Lebih rendah dari tekanan atmosfer",
      "Selalu sama dengan tekanan atmosfer",
      "Tidak dipengaruhi volume",
    ],
    answer: 1,
    explanation:
      "Peningkatan volume paru menurunkan tekanan intrapulmoner di bawah tekanan atmosfer sehingga udara masuk.",
  },
  {
    question: "Apa fungsi surfaktan pada alveolus?",
    options: [
      "Meningkatkan tegangan permukaan",
      "Menghasilkan hemoglobin",
      "Mengurangi tegangan permukaan",
      "Menyaring debu di hidung",
    ],
    answer: 2,
    explanation:
      "Surfaktan yang dihasilkan sel alveolar tipe II mengurangi tegangan permukaan dan membantu mencegah kolaps alveolus.",
  },
  {
    question: "Apa ciri utama emfisema?",
    options: [
      "Infeksi rongga hidung",
      "Peradangan pita suara",
      "Peningkatan jumlah silia",
      "Kerusakan dinding alveolus",
    ],
    answer: 3,
    explanation:
      "Kerusakan dinding alveolus mengurangi luas permukaan pertukaran gas dan elastisitas paru.",
  },
  {
    question: "Apa penyebab tuberkulosis (TBC)?",
    options: [
      "Mycobacterium tuberculosis",
      "Alergi serbuk sari",
      "Kekurangan surfaktan",
      "Kontraksi diafragma",
    ],
    answer: 0,
    explanation:
      "TBC disebabkan bakteri Mycobacterium tuberculosis dan dapat menular melalui udara.",
  },
  {
    question: "Apa yang terjadi saat ekspirasi tenang?",
    options: [
      "Diafragma berkontraksi lebih kuat",
      "Volume rongga dada meningkat",
      "Diafragma relaksasi dan paru mengalami recoil elastis",
      "Tekanan intrapulmoner selalu negatif",
    ],
    answer: 2,
    explanation:
      "Ekspirasi tenang umumnya pasif: diafragma relaksasi, volume paru menurun karena recoil elastis, dan udara keluar.",
  },
  {
    question: "Kebiasaan mana yang paling baik untuk kesehatan paru?",
    options: [
      "Merokok hanya saat akhir pekan",
      "Tidak merokok dan menghindari asap rokok",
      "Mengabaikan batuk menetap",
      "Menutup seluruh ventilasi ruangan",
    ],
    answer: 1,
    explanation:
      "Tidak merokok dan menghindari asap rokok mengurangi paparan iritan yang merusak saluran napas serta alveolus.",
  },
];
export function quizScore(answers: number[]) {
  const correct = questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
  const percentage = Math.round((correct / questions.length) * 100);
  return {
    correct,
    wrong: questions.length - correct,
    percentage,
    grade: percentage >= 80 ? "Sangat Baik" : percentage >= 60 ? "Baik" : "Perlu Belajar Lagi",
  };
}
