// Profile Slots — tiga slot di samping badge terbaru.
//
// Gagasan utamanya sederhana: setiap profil memajang tiga slot kosong
// tepat di sebelah badge paling baru miliknya, di tempat yang bisa
// dilihat siapa pun yang membuka profil itu. Karena posisinya publik,
// kemajuannya terasa nyata — bukan angka tersembunyi di halaman
// pengaturan, melainkan deretan lingkaran yang makin penuh dari hari
// ke hari.
//
// Aturan geraknya dua arah. Satu check-in harian mengisi satu slot.
// Satu hari yang terlewat mengosongkan satu slot yang sudah terisi.
// Jadi bolos bukan sekadar "tidak bertambah" — bolos memundurkan
// kemajuan yang sudah terlihat, dan pemilik profil tahu persis apa
// yang hilang kalau ia absen sehari saja.
//
// Saat slot ketiga akhirnya penuh, sistem mencetak (mint) badge baru
// yang bertanggal hari itu, lalu ketiga slot kembali kosong untuk
// putaran berikutnya. Karena butuh tiga pengisian bersih dan setiap
// hari bolong mengurangi satu, ritme alaminya sekitar dua badge baru
// per minggu bagi pemilik yang rajin — cukup sering untuk terasa
// hidup, cukup jarang untuk tetap berharga.
//
// Berkas ini hanya menulis satu kalimat entri ke entry.txt. Kalimat
// itu merangkum seluruh mekanik di atas dalam satu baris.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Put three slots beside each profile's newest badge, one filling per daily check-in and one emptying per missed day, mint a dated badge when the third fills, so owners return daily to protect visible progress and mint about twice a week.";

const OUTPUT_FILE_NAME = "entry.txt";
const FALLBACK_OUTPUT_DIR = "/output";
const OUTPUT_FILE_MODE = 0o644;

// Gerbang panjang entri. Batas bawah mencegah entri hampa, batas atas
// menjaga kalimat tetap ringkas: satu kalimat yang bisa dibaca sekilas
// di profil, bukan paragraf yang tenggelam di antara elemen lain.
const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 240;

/**
 * Menghitung panjang teks dalam code-point Unicode, bukan byte dan
 * bukan unit UTF-16. Dengan begitu karakter di luar ASCII — misalnya
 * tanda baca tipografis atau emoji — terhitung satu per simbol yang
 * terlihat, sesuai cara pembaca menghitungnya.
 */
function countCodePoints(text: string): number {
  return [...text].length;
}

/**
 * Memastikan teks entri layak ditulis. Tiga syarat diperiksa berurutan
 * agar pesan kesalahan menunjuk masalah yang paling mendasar lebih
 * dulu: bentuk barisnya, lalu isinya, terakhir panjangnya.
 */
function validateEntryText(text: string): number {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error(
      "ENTRY_TEXT harus satu baris: karakter newline (\\n atau \\r) tidak diizinkan.",
    );
  }
  if (text.trim() === "") {
    throw new Error("ENTRY_TEXT tidak boleh kosong atau hanya berisi spasi.");
  }
  const length = countCodePoints(text);
  if (length < MIN_CODE_POINTS || length > MAX_CODE_POINTS) {
    throw new Error(
      `ENTRY_TEXT harus ${MIN_CODE_POINTS}-${MAX_CODE_POINTS} karakter code-point, diterima ${length}.`,
    );
  }
  return length;
}

function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured !== undefined && configured.trim() !== "") {
    return configured;
  }
  return FALLBACK_OUTPUT_DIR;
}

function main(): void {
  // Validasi dulu sebelum menyentuh disk: entri yang gagal gerbang
  // tidak boleh meninggalkan berkas setengah jadi di folder keluaran.
  const length = validateEntryText(ENTRY_TEXT);

  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });

  const targetPath = join(outputDir, OUTPUT_FILE_NAME);
  writeFileSync(targetPath, ENTRY_TEXT, { encoding: "utf8" });
  chmodSync(targetPath, OUTPUT_FILE_MODE);

  console.log(`entry.txt ditulis ke ${targetPath} (${length} karakter).`);
}

try {
  main();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Gagal menulis entry.txt: ${message}`);
  process.exitCode = 1;
}
