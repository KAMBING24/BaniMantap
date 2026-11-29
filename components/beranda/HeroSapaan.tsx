import Link from "next/link";
import { KONTAK_POSKO, tautanWhatsApp } from "@/lib/kontak-posko";

/**
 * Kutipan pribadi H. Soni. Masih DRAF — belum disetujui beliau/tim, jadi HANYA tampil di mode
 * pengembangan (dengan label "DRAF"). Setelah disetujui: ganti teksnya dan set `disetujui: true`.
 */
const KUTIPAN = {
  teks: "Amanah ini milik warga. Pintu posko selalu terbuka — sampaikan saja kebutuhan Bapak/Ibu, kita kerjakan bersama.",
  disetujui: false,
};

const JABATAN = ["Ketua Badan Kehormatan DPRD", "Anggota Komisi IV · Kesejahteraan Rakyat"];

export function HeroSapaan() {
  const tampilKutipan = KUTIPAN.disetujui || process.env.NODE_ENV !== "production";
  const wa = KONTAK_POSKO.whatsapp;

  return (
    <section className="b-hero" aria-labelledby="b-nama">
      <div className="b-hero-teks">
        <p className="b-sapa">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 11V6a2 2 0 0 0-4 0v1" /><path d="M14 10V4a2 2 0 0 0-4 0v2" /><path d="M10 10.5V6a2 2 0 0 0-4 0v8" /><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" /></svg>
          Wilujeng sumping, warga Dapil 5!
        </p>
        <h1 id="b-nama" className="b-nama">
          H. Soni Daniswara, S.E.
        </h1>
        <p className="b-peran">
          Wakil Anda di <strong>DPRD Kota Bandung</strong> untuk warga <strong>Bojongloa Kaler, Astana Anyar, dan Regol</strong>.
        </p>
        {/* Fakta dari halaman Profil: Relawan Bongsor 2019 → DPRD 2024 (8.827 suara, terbanyak di Dapil 5) */}
        <p className="b-perjalanan">
          Hatinya bersama warga jauh sebelum duduk di dewan: sejak <strong>2019</strong> turun langsung lewat <strong>Relawan Bongsor</strong> dan ambulans gratis,
          mendampingi warga prasejahtera hingga ke rumah sakit. Sejak <strong>2024</strong>, perjuangan itu dibawa ke tempat aturan dibuat.
        </p>
        <ul className="b-jabatan" aria-label="Jabatan">
          <li>Fraksi PKB · 8.827 suara, terbanyak di Dapil 5</li>
          {JABATAN.map((j) => (
            <li key={j}>{j}</li>
          ))}
        </ul>

        {tampilKutipan && (
          <blockquote className="b-kutipan">
            {!KUTIPAN.disetujui && <span className="b-draf">DRAF — menunggu persetujuan, tidak tampil di situs publik</span>}
            <p>&ldquo;{KUTIPAN.teks}&rdquo;</p>
            <footer>— H. Soni Daniswara</footer>
          </blockquote>
        )}

        <div className="b-aksi">
          <Link href="/profil" className="b-btn b-btn-utama">
            Kenali Beliau &amp; Rekam Jejaknya
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </Link>
          {wa ? (
            <a href={tautanWhatsApp(wa, "Assalamualaikum, saya warga Dapil 5 ingin menghubungi Posko BANI MANTAP.")} className="b-btn b-btn-kedua" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.4.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7 0 1.2Z" /></svg>
              Chat Posko via WhatsApp
            </a>
          ) : (
            <Link href="#rekam-jejak" className="b-btn b-btn-kedua">
              Lihat Capaian Kerja
            </Link>
          )}
        </div>
      </div>

      <div className="b-foto-wrap">
        <div className="b-foto-lengkung" aria-hidden="true" />
        <img src="/img/soni_action.webp" alt="H. Soni Daniswara, S.E. menyapa warga dengan salam" className="b-foto" fetchPriority="high" width={1080} height={1350} />
        <div className="b-foto-label b-foto-label-bawah">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
          <span>
            <strong>Dapil 5</strong> Kota Bandung
          </span>
        </div>
        <div className="b-foto-label b-foto-label-atas">
          <span className="b-titik" aria-hidden="true" /> Bersama warga sejak 2019
        </div>
      </div>
    </section>
  );
}
