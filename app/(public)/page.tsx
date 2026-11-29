import Link from "next/link";
import { getBerita } from "@/lib/berita";
import { BeritaProvider, KartuKegiatan } from "@/components/n8n/Berita";
import { KpiCounters } from "@/components/n8n/KpiCounters";
import { getCapaian, type DataCapaian } from "@/lib/capaian";
import { HeroSapaan } from "@/components/beranda/HeroSapaan";
import { StripWarga } from "@/components/beranda/StripWarga";

const svg = (d: React.ReactNode) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{d}</svg>
);

/** Empat angka utama — label bahasa sehari-hari, angka dari sumber yang sama dengan halaman Capaian. */
const ANGKA = (cap: DataCapaian) => [
  { nilai: cap.pip.total.total, label: "siswa penerima & usulan PIP", ket: "Bantuan biaya sekolah SD–SMA", ikon: svg(<><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></>) },
  { nilai: cap.rutilahu.total, label: "rumah dalam program bedah rumah", ket: "Rumah tidak layak huni (Rutilahu)", ikon: svg(<><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M9 22V12h6v10" /></>) },
  { nilai: cap.pelatihan.total + cap.padatKarya.total, label: "warga ikut pelatihan & padat karya", ket: "Bekal keterampilan & upah harian", ikon: svg(<><rect width="20" height="14" x="2" y="7" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></>) },
  { nilai: cap.bongsor.total, label: "pendampingan pasien & ambulans", ket: "Lewat Relawan Bongsor", ikon: svg(<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />) },
];

export const dynamic = "force-dynamic"; // data dari database (cache 60 detik di lib/berita)

export default async function BerandaPage() {
  const [semua, cap] = await Promise.all([getBerita(), getCapaian()]);
  // 4 kegiatan; CSS menampilkan 3 di PC, 4 (2×2) di tablet, 2 di HP — grid selalu penuh
  const terbaru = semua.slice(0, 4);
  return (
    <BeritaProvider>
    <section id="beranda" className="tab-pane active beranda">
      {/* HERO SAPAAN (gaya hangat & merakyat) + foto bersama warga */}
      <HeroSapaan />
      <StripWarga />

      {/* REKAM JEJAK: angka capaian dalam bahasa sehari-hari, tiap kartu menuju bukti di halaman Capaian */}
      <section className="b-bagian" id="rekam-jejak" aria-labelledby="rekam-jejak-judul">
        <div className="b-strip-kepala">
          <div>
            <p className="b-kicker">Rekam jejak{cap.periode.semua ? ` ${cap.periode.semua}` : ""}</p>
            <h2 id="rekam-jejak-judul" className="b-judul">Yang sudah dikerjakan bersama warga</h2>
          </div>
          <Link href="/capaian" className="b-tautan">
            Lihat rincian &amp; peta capaian <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className="b-angka-grid">
          {ANGKA(cap).map((a) => (
            <li key={a.label}>
              <Link href="/capaian" className="b-angka">
                <span className="b-angka-ikon" aria-hidden="true">{a.ikon}</span>
                <span className="b-angka-nilai kpi-counter" data-target={a.nilai}>{a.nilai.toLocaleString("id-ID")}</span>
                <span className="b-angka-label">{a.label}</span>
                <span className="b-angka-ket">{a.ket}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* KEGIATAN TERBARU (otomatis dari pipeline berita) */}
      <section className="b-bagian" aria-labelledby="kegiatan-judul">
        <div className="b-strip-kepala">
          <div>
            <p className="b-kicker">Kegiatan terbaru</p>
            <h2 id="kegiatan-judul" className="b-judul">Kabar dari lapangan</h2>
          </div>
          <Link href="/berita" className="b-tautan">
            Lihat semua kegiatan <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="b-kartu-grid">
          {terbaru.map((item) => <KartuKegiatan key={item.id} item={item} />)}
        </div>
      </section>
    </section>
      <KpiCounters />
    </BeritaProvider>
  );
}
