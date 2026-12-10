// DEMO Katalog Tenaga Kerja - Rivenhold. Data contoh, hanya di localStorage browser ini.
const RH_KEY = "rh_katalog_demo_kandidat_v1";

const RH_SEED = [
  { id: "KM-001", nama: "Siti R.", kategori: "Rumah Tangga", posisi: "Asisten Rumah Tangga", lokasi: "Jakarta Selatan", usia: 29, pengalaman: "3 tahun", skills: ["Masak", "Bersih-bersih", "Momong anak"], status: "Tersedia", bio: "Pengalaman 3 tahun bekerja di keluarga dengan 2 anak. Terbiasa masak menu sehari-hari dan momong balita." },
  { id: "KM-002", nama: "Dewi A.", kategori: "Rumah Tangga", posisi: "Baby Sitter", lokasi: "Tangerang", usia: 24, pengalaman: "2 tahun", skills: ["Bayi 0-2 tahun", "MPASI", "Sertifikat dasar"], status: "Tersedia", bio: "Fokus mengasuh bayi usia 0-2 tahun, paham jadwal MPASI dan tidur." },
  { id: "KM-003", nama: "Bambang S.", kategori: "Konstruksi", posisi: "Tukang Bangunan", lokasi: "Bekasi", usia: 38, pengalaman: "10 tahun", skills: ["Bata & plester", "Keramik", "Baca gambar kerja"], status: "Proses", bio: "Sudah menangani proyek rumah dan ruko, biasa kerja tim 3-5 orang." },
  { id: "KM-004", nama: "Ahmad F.", kategori: "Konstruksi", posisi: "Tukang Las", lokasi: "Depok", usia: 33, pengalaman: "6 tahun", skills: ["Las listrik", "Las argon", "Pagar & kanopi"], status: "Tersedia", bio: "Spesialis las pagar, kanopi, dan rangka atap baja ringan." },
  { id: "KM-005", nama: "Yusuf P.", kategori: "Pabrik", posisi: "Operator Produksi", lokasi: "Cikarang", usia: 27, pengalaman: "4 tahun", skills: ["Mesin produksi", "QC dasar", "Shift malam"], status: "Ditempatkan", bio: "Berpengalaman di lini produksi makanan, biasa kerja sistem shift." },
  { id: "KM-006", nama: "Rina W.", kategori: "Pabrik", posisi: "Operator Produksi", lokasi: "Karawang", usia: 25, pengalaman: "2 tahun", skills: ["Packing", "Mesin sealing", "Teliti"], status: "Tersedia", bio: "Terbiasa kerja target harian di bagian packing dan sealing." },
  { id: "KM-007", nama: "Hendra K.", kategori: "Driver", posisi: "Sopir Pribadi", lokasi: "Jakarta Barat", usia: 35, pengalaman: "7 tahun", skills: ["SIM A & B1", "Matic & manual", "Rute Jabodetabek"], status: "Tersedia", bio: "Hafal rute Jabodetabek, pernah jadi sopir pribadi keluarga 4 tahun." },
  { id: "KM-008", nama: "Agus M.", kategori: "Driver", posisi: "Sopir Operasional", lokasi: "Bogor", usia: 30, pengalaman: "3 tahun", skills: ["SIM B2", "Angkutan barang", "Perawatan kendaraan"], status: "Proses", bio: "Biasa bawa kendaraan operasional antar gudang, paham servis ringan." },
  { id: "KM-009", nama: "Lestari N.", kategori: "Admin & Kantor", posisi: "Admin Kantor", lokasi: "Jakarta Pusat", usia: 26, pengalaman: "3 tahun", skills: ["Ms. Excel", "Input data", "Surat-menyurat"], status: "Tersedia", bio: "Pengalaman admin di perusahaan distribusi, cekatan input data dan laporan." },
  { id: "KM-010", nama: "Fitri H.", kategori: "Perawatan", posisi: "Perawat Lansia", lokasi: "Jakarta Timur", usia: 31, pengalaman: "5 tahun", skills: ["Perawatan lansia", "Pengobatan dasar", "Sabar & telaten"], status: "NonAktif", bio: "Pernah merawat lansia pasca stroke, paham kebutuhan obat harian." },
];

function rhLoad() {
  const raw = localStorage.getItem(RH_KEY);
  if (!raw) {
    localStorage.setItem(RH_KEY, JSON.stringify(RH_SEED));
    return RH_SEED.slice();
  }
  try { return JSON.parse(raw); } catch (e) { return []; }
}

function rhSave(list) {
  localStorage.setItem(RH_KEY, JSON.stringify(list));
}

function rhEsc(v) {
  return String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function rhInitials(nama) {
  return String(nama).split(" ").map((s) => s[0]).join("").slice(0, 2).toUpperCase();
}

(function () {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach((el) => io.observe(el));
})();
