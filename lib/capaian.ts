// Angka halaman Capaian & panel peta — SATU sumber supaya tidak pernah saling bertentangan.
// Utama: tabel DataBantuan (hasil `npm run db:import`). Cadangan bila database gangguan:
// content/metrics_summary.json & content/pelatihan_data.json (hasil pipeline yang sama).
import metrics from "@/content/metrics_summary.json";
import pelatihanJson from "@/content/pelatihan_data.json";
import bongsorJson from "@/content/bongsor_layanan.json";
import { prisma } from "@/lib/prisma";

export type KodeWilayah = "boler" | "astar" | "regol";
export type Sorotan = { label: string; value: string; detail: string };
export type Jumlah = { nama: string; n: number };
export type DuaStatus = { acc: number; usulan: number; total: number };

export const KECAMATAN: Record<KodeWilayah, { nama: string; kelurahan: string[] }> = {
  boler: { nama: "Bojongloa Kaler", kelurahan: ["Babakan Asih", "Babakan Tarogong", "Jamika", "Kopo", "Suka Asih"] },
  astar: { nama: "Astana Anyar", kelurahan: ["Cibadak", "Karanganyar", "Karasak", "Nyengseret", "Panjunan", "Pelindung Hewan"] },
  regol: { nama: "Regol", kelurahan: ["Ancol", "Balonggede", "Ciateul", "Cigereleng", "Ciseureuh", "Pasirluyu", "Pungkur"] },
};

const rapat = (s: string) => s.toLowerCase().replace(/[^a-z]/g, "");

function jarak(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

const DAFTAR_KEL = (Object.keys(KECAMATAN) as KodeWilayah[]).flatMap((k) =>
  [...KECAMATAN[k].kelurahan, KECAMATAN[k].nama].map((nama) => ({ nama, kode: k, kunci: rapat(nama) })),
);

/** Nama kelurahan dari Excel (sering salah ketik: "Babaka Nasih", "Sukaaish") -> kelurahan & kecamatan Dapil 5. */
export function kenaliKelurahan(raw: string | null | undefined): { kelurahan: string; kode: KodeWilayah } | null {
  const k = rapat(raw || "");
  if (k.length < 4) return null;
  let terbaik: (typeof DAFTAR_KEL)[number] | null = null;
  let skor = Infinity;
  for (const x of DAFTAR_KEL) {
    const s = jarak(k, x.kunci);
    if (s < skor) [terbaik, skor] = [x, s];
  }
  return terbaik && skor <= 2 ? { kelurahan: terbaik.nama, kode: terbaik.kode } : null;
}

const fmt = (n: number) => n.toLocaleString("id-ID");
const urut = (o: Record<string, number>): Jumlah[] =>
  Object.entries(o).map(([nama, n]) => ({ nama, n })).sort((a, b) => b.n - a.n || a.nama.localeCompare(b.nama));
const judul = (s: string) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
const sudahAcc = (status: string | null) => /^(acc|terealisasi)/i.test(status || "");

export type DataCapaian = {
  sumber: "database" | "berkas";
  pip: { sd: DuaStatus; smp: DuaStatus; sma: DuaStatus; total: DuaStatus };
  rutilahu: { total: number; perKelurahan: Jumlah[]; terealisasi: number; berjalan: number; akanBerjalan: number };
  kip: { total: number; perKelurahan: Jumlah[] };
  pelatihan: { total: number; bidang: Jumlah[] };
  padatKarya: { total: number; perWilayah: Jumlah[] };
  disabilitas: { total: number; perKelurahan: Jumlah[] };
  bongsor: { total: number; bulanan: Jumlah[]; lainnya: Jumlah[]; rataRata: number; tertinggi: Jumlah; perTahun: Jumlah[] };
  /** Rentang tahun data per program, dari Excel (mis. "2025–2026") — label halaman tidak ditulis mati */
  periode: { pip: string; kip: string; program: string; bongsor: string; semua: string };
  /** Peserta pelatihan & padat karya per kecamatan (null bila database tidak tersedia) */
  perKecamatan: Record<KodeWilayah, { pelatihan: number; padatKarya: number; kip: number; rutilahu: number; disabilitas: number }> | null;
};

const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

function dariBerkas(): DataCapaian {
  const bp = metrics.breakdown_pip;
  const dua = (n: number): DuaStatus => ({ acc: 0, usulan: 0, total: n });
  // Kunci "Januari 2025" (berurutan dari data) atau "Januari" (format lama); selain nama bulan = "lainnya"
  const tren = bongsorJson.tren_bulanan as Record<string, number>;
  const bulanIni = (k: string) => BULAN.includes(k.split(" ")[0]);
  const bulanan = Object.keys(tren).filter(bulanIni).map((k) => ({ nama: k, n: tren[k] }));
  const lainnya = Object.keys(tren).filter((k) => !bulanIni(k)).map((k) => ({ nama: k, n: tren[k] }));
  const perTahun = Object.entries((bongsorJson as { per_tahun?: Record<string, number> }).per_tahun ?? {}).map(([nama, n]) => ({ nama, n }));
  const pd = (metrics as { periode_data?: Partial<DataCapaian["periode"]> }).periode_data ?? {};
  const sumBulan = bulanan.reduce((a, b) => a + b.n, 0);
  return {
    sumber: "berkas",
    pip: { sd: dua(bp.sd), smp: dua(bp.smp), sma: dua(bp.sma_smk), total: dua(bp.sd + bp.smp + bp.sma_smk) },
    rutilahu: {
      total: metrics.kpi_utama.total_unit_rutilahu,
      perKelurahan: urut(metrics.breakdown_rutilahu_kelurahan).map((x) => ({ ...x, nama: judul(x.nama) })),
      terealisasi: 0, berjalan: 0, akanBerjalan: 0,
    },
    kip: { total: metrics.kpi_utama.total_ajuan_kip_kuliah, perKelurahan: [] },
    pelatihan: {
      total: pelatihanJson.total_peserta_pelatihan,
      bidang: pelatihanJson.program_kejuruan.map((p) => ({ nama: p.bidang, n: p.peserta })).sort((a, b) => b.n - a.n),
    },
    padatKarya: {
      total: pelatihanJson.total_pekerja_padat_karya,
      perWilayah: pelatihanJson.padat_karya.map((p) => ({ nama: p.wilayah.replace(/^Kelurahan /, ""), n: p.peserta })),
    },
    disabilitas: { total: metrics.kpi_utama.total_bantuan_disabilitas, perKelurahan: [] },
    bongsor: {
      total: bongsorJson.total_aksi,
      bulanan,
      lainnya,
      rataRata: bulanan.length ? Math.round(sumBulan / bulanan.length) : 0,
      tertinggi: bulanan.reduce((a, b) => (b.n > a.n ? b : a), bulanan[0] ?? { nama: "-", n: 0 }),
      perTahun,
    },
    periode: { pip: pd.pip || "", kip: pd.kip || "", program: pd.program || "", bongsor: pd.bongsor || "", semua: pd.semua || "" },
    perKecamatan: null,
  };
}

async function dariDatabase(dasar: DataCapaian): Promise<DataCapaian> {
  const rows = await prisma.dataBantuan.groupBy({
    by: ["kategori", "status", "kelurahan", "institusi"],
    _count: true,
  });
  if (!rows.length) return dasar;

  const pip = { sd: { acc: 0, usulan: 0, total: 0 }, smp: { acc: 0, usulan: 0, total: 0 }, sma: { acc: 0, usulan: 0, total: 0 } };
  const rutKel: Record<string, number> = {};
  const kipKel: Record<string, number> = {};
  const disKel: Record<string, number> = {};
  const bidang: Record<string, number> = {};
  const padatKel: Record<string, number> = {};
  const rut = { terealisasi: 0, berjalan: 0, akanBerjalan: 0 };
  const kosong = () => ({ pelatihan: 0, padatKarya: 0, kip: 0, rutilahu: 0, disabilitas: 0 });
  const perKec: Record<KodeWilayah, ReturnType<typeof kosong>> = { boler: kosong(), astar: kosong(), regol: kosong() };

  for (const r of rows) {
    const n = r._count;
    const jenjang = r.kategori === "pip_sd" ? "sd" : r.kategori === "pip_smp" ? "smp" : r.kategori === "pip_sma" ? "sma" : null;
    if (jenjang) {
      pip[jenjang].total += n;
      pip[jenjang][sudahAcc(r.status) ? "acc" : "usulan"] += n;
      continue;
    }
    // KIP menyimpan kelurahan di kolom institusi
    const kel = kenaliKelurahan(r.kategori === "kip" ? r.institusi : r.kelurahan);
    const namaKel = kel?.kelurahan || "Luar Dapil 5";
    if (r.kategori === "rutilahu") {
      rutKel[namaKel] = (rutKel[namaKel] || 0) + n;
      const s = (r.status || "").toUpperCase();
      if (s.startsWith("TEREALISASI")) rut.terealisasi += n;
      else if (s.startsWith("AKAN")) rut.akanBerjalan += n;
      else rut.berjalan += n;
      if (kel) perKec[kel.kode].rutilahu += n;
    } else if (r.kategori === "kip") {
      kipKel[namaKel] = (kipKel[namaKel] || 0) + n;
      if (kel) perKec[kel.kode].kip += n;
    } else if (r.kategori === "disabilitas") {
      disKel[namaKel] = (disKel[namaKel] || 0) + n;
      if (kel) perKec[kel.kode].disabilitas += n;
    } else if (r.kategori === "pelatihan") {
      const padat = /padat karya/i.test(r.institusi || "");
      if (padat) padatKel[namaKel] = (padatKel[namaKel] || 0) + n;
      else bidang[r.institusi || "Lainnya"] = (bidang[r.institusi || "Lainnya"] || 0) + n;
      if (kel) perKec[kel.kode][padat ? "padatKarya" : "pelatihan"] += n;
    }
  }

  const tot = (k: "acc" | "usulan" | "total") => pip.sd[k] + pip.smp[k] + pip.sma[k];
  const jml = (o: Record<string, number>) => Object.values(o).reduce((a, b) => a + b, 0);
  return {
    ...dasar,
    sumber: "database",
    pip: { ...pip, total: { acc: tot("acc"), usulan: tot("usulan"), total: tot("total") } },
    rutilahu: { total: jml(rutKel), perKelurahan: urut(rutKel), ...rut },
    kip: { total: jml(kipKel), perKelurahan: urut(kipKel) },
    pelatihan: { total: jml(bidang), bidang: urut(bidang) },
    padatKarya: { total: jml(padatKel), perWilayah: urut(padatKel) },
    disabilitas: { total: jml(disKel), perKelurahan: urut(disKel) },
    perKecamatan: perKec,
  };
}

let cache: { at: number; data: DataCapaian } | null = null;

/** Angka capaian (cache 5 menit; data bantuan hanya berubah saat impor Excel). */
export async function getCapaian(): Promise<DataCapaian> {
  if (cache && Date.now() - cache.at < 5 * 60_000) return cache.data;
  const dasar = dariBerkas();
  try {
    const data = await dariDatabase(dasar);
    cache = { at: Date.now(), data };
    return data;
  } catch (err) {
    console.error("[capaian] database tidak tersedia, memakai berkas cadangan:", err);
    return dasar;
  }
}

/** Isi panel kanan peta per wilayah — dihitung dari data yang sama dengan kartu. */
export function sorotanWilayah(d: DataCapaian): Record<"all" | KodeWilayah, Sorotan[]> {
  const pk = d.perKecamatan;
  const kel = (daftar: Jumlah[], kode: KodeWilayah) =>
    daftar.filter((x) => KECAMATAN[kode].kelurahan.includes(x.nama)).map((x) => `${x.nama} (${x.n})`).join(", ");
  const wilayah = (kode: KodeWilayah): Sorotan[] => {
    const s = pk?.[kode];
    const out: Sorotan[] = [];
    if (s?.rutilahu) out.push({ label: "BEDAH RUMAH", value: `${fmt(s.rutilahu)} Unit`, detail: kel(d.rutilahu.perKelurahan, kode) });
    if (s?.pelatihan) out.push({ label: "PESERTA PELATIHAN", value: `${fmt(s.pelatihan)} Orang`, detail: "Warga kecamatan ini yang ikut pelatihan kerja" });
    if (s?.padatKarya) out.push({ label: "PADAT KARYA TUNAI", value: `${fmt(s.padatKarya)} Pekerja`, detail: kel(d.padatKarya.perWilayah, kode) });
    if (s?.kip) out.push({ label: "USULAN KIP KULIAH", value: `${fmt(s.kip)} Mahasiswa`, detail: kel(d.kip.perKelurahan, kode) });
    if (s?.disabilitas) out.push({ label: "KURSI RODA", value: `${fmt(s.disabilitas)} Usulan`, detail: kel(d.disabilitas.perKelurahan, kode) });
    if (!out.length)
      out.push({ label: "DATA PER WILAYAH", value: "Belum dipilah", detail: "Data PIP & layanan ambulans tercatat se-Dapil 5, belum dirinci per kecamatan." });
    return out.slice(0, 4);
  };
  return {
    all: [
      { label: "BEASISWA PIP", value: `${fmt(d.pip.total.total)} Siswa`, detail: `SD ${fmt(d.pip.sd.total)} · SMP ${fmt(d.pip.smp.total)} · SMA/SMK/SLB ${fmt(d.pip.sma.total)}` },
      { label: "BEDAH RUMAH", value: `${fmt(d.rutilahu.total)} Unit`, detail: "Rumah tidak layak huni keluarga prasejahtera" },
      { label: "AMBULANS & SOSIAL", value: `${fmt(d.bongsor.total)} Kasus`, detail: `Pendampingan medis & tanggap darurat ${d.periode.bongsor}`.trim() },
      { label: "PELATIHAN & PADAT KARYA", value: `${fmt(d.pelatihan.total + d.padatKarya.total)} Orang`, detail: `${fmt(d.pelatihan.total)} peserta pelatihan + ${fmt(d.padatKarya.total)} pekerja padat karya` },
    ],
    boler: wilayah("boler"),
    astar: wilayah("astar"),
    regol: wilayah("regol"),
  };
}
