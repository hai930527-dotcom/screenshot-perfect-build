export const categories = ["Semua", "Infeksi", "Inflamasi/Alergi", "Kronis"];
export const disorders = [
  {
    name: "Asma",
    category: "Inflamasi/Alergi",
    summary: "Peradangan kronis dengan penyempitan jalan napas yang dapat berubah-ubah.",
    symptoms: "Mengi, sesak napas, batuk malam hari, dan dada terasa berat.",
    cause: "Interaksi faktor genetik dengan alergen, asap, olahraga, atau infeksi.",
    prevention: "Kenali pemicu, hindari asap rokok, dan ikuti rencana pengobatan dari dokter.",
  },
  {
    name: "Bronkitis",
    category: "Inflamasi/Alergi",
    summary: "Peradangan pada bronkus; dapat bersifat akut atau kronis.",
    symptoms: "Batuk dengan atau tanpa dahak, rasa tidak nyaman di dada, dan kelelahan.",
    cause:
      "Bronkitis akut umumnya disebabkan virus; bentuk kronis berkaitan dengan iritan seperti asap rokok.",
    prevention: "Hindari rokok dan polusi, cuci tangan, serta lengkapi vaksinasi sesuai anjuran.",
  },
  {
    name: "Pneumonia",
    category: "Infeksi",
    summary: "Infeksi jaringan paru yang dapat membuat alveolus terisi cairan atau nanah.",
    symptoms: "Demam, batuk, sesak napas, dan nyeri dada saat bernapas.",
    cause: "Infeksi bakteri, virus, atau jamur pada jaringan paru.",
    prevention: "Vaksinasi sesuai anjuran, kebersihan tangan, nutrisi baik, dan tidak merokok.",
  },
  {
    name: "Emfisema",
    category: "Kronis",
    summary: "Kerusakan dinding alveolus yang mengurangi luas permukaan pertukaran gas.",
    symptoms: "Sesak progresif, terutama saat aktivitas, dan toleransi aktivitas menurun.",
    cause:
      "Paparan asap rokok jangka panjang; sebagian kasus berkaitan dengan defisiensi alfa-1 antitripsin.",
    prevention: "Tidak merokok, berhenti merokok, dan batasi paparan debu serta bahan kimia.",
  },
  {
    name: "TBC",
    category: "Infeksi",
    summary: "Tuberkulosis adalah infeksi yang paling sering menyerang paru-paru.",
    symptoms: "Batuk menetap, keringat malam, penurunan berat badan, dan kadang batuk darah.",
    cause: "Mycobacterium tuberculosis yang menular melalui udara dari orang dengan TBC aktif.",
    prevention:
      "Ventilasi baik, etika batuk, pemeriksaan kontak, dan pengobatan tuntas sesuai arahan tenaga kesehatan.",
  },
];
export function filterDisorders(query: string, category: string) {
  const q = query.trim().toLocaleLowerCase("id");
  return disorders.filter(
    (d) =>
      (category === "Semua" || d.category === category) &&
      `${d.name} ${d.summary} ${d.symptoms} ${d.cause}`.toLocaleLowerCase("id").includes(q),
  );
}
