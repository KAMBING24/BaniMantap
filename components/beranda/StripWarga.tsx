import fs from "fs";
import path from "path";
import Link from "next/link";
import type { BeritaItem } from "@/lib/berita";

type Foto = { src: string; alt: string; keterangan?: string; href?: string };

const EKSTENSI = /\.(jpe?g|png|webp|avif)$/i;

/** Foto H. Soni bersama warga dari public/img/warga (diunggah tim; harus sudah boleh dipublikasikan). */
function fotoWarga(): Foto[] {
  try {
    const dir = path.join(process.cwd(), "public", "img", "warga");
    return fs
      .readdirSync(dir)
      .filter((f) => EKSTENSI.test(f))
      .sort()
      .map((f) => ({ src: `/img/warga/${encodeURIComponent(f)}`, alt: "H. Soni Daniswara bersama warga Dapil 5" }));
  } catch {
    return [];
  }
}

/**
 * Strip "Di Tengah Warga": foto bersama warga, dilengkapi foto kegiatan dari berita yang sudah terbit.
 * Digeser ke samping (scroll-snap) di semua ukuran layar.
 */
export function StripWarga({ berita }: { berita: BeritaItem[] }) {
  const dariBerita: Foto[] = berita
    .filter((b) => b.image_large || b.thumbnail)
    .slice(0, 4)
    .map((b) => ({ src: (b.image_large || b.thumbnail) as string, alt: b.judul, keterangan: b.judul, href: "/berita" }));
  // Foto pilihan tim (bersama warga) diutamakan; gambar berita hanya cadangan selama folder masih kosong,
  // karena sebagian gambar berita berupa grafis/poster, bukan foto bersama warga.
  const warga = fotoWarga();
  const foto = (warga.length ? warga : dariBerita).slice(0, 8);
  if (!foto.length) return null;

  return (
    <section className="b-strip" aria-labelledby="b-strip-judul">
      <div className="b-strip-kepala">
        <div>
          <p className="b-kicker">Di tengah warga</p>
          <h2 id="b-strip-judul" className="b-judul">Hadir langsung, mendengar langsung</h2>
        </div>
        <Link href="/berita" className="b-tautan">
          Lihat semua kegiatan <span aria-hidden="true">→</span>
        </Link>
      </div>
      <ul className="b-strip-daftar">
        {foto.map((f, i) => {
          const isi = (
            <>
              <img src={f.src} alt={f.alt} loading={i < 2 ? "eager" : "lazy"} />
              {f.keterangan && <span className="b-strip-ket">{f.keterangan}</span>}
            </>
          );
          return (
            <li key={f.src} className="b-strip-item">
              {f.href ? <Link href={f.href}>{isi}</Link> : isi}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
