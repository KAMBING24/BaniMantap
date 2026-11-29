import fs from "fs";
import path from "path";
import Link from "next/link";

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
 * Strip "Di Tengah Warga": HANYA foto H. Soni bersama warga dari public/img/warga.
 * Tidak memakai gambar berita (sudah tampil di "Kabar dari lapangan" — supaya tidak dobel).
 * Folder kosong → bagian ini tidak ditampilkan.
 */
export function StripWarga() {
  const foto = fotoWarga().slice(0, 8);
  if (!foto.length) return null;

  return (
    <section className="b-strip" aria-labelledby="b-strip-judul">
      <div className="b-strip-kepala">
        <div>
          <p className="b-kicker">Di tengah warga</p>
          <h2 id="b-strip-judul" className="b-judul">Hadir langsung, mendengar langsung</h2>
        </div>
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
