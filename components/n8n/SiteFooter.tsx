import { KONTAK_POSKO } from "@/lib/kontak-posko";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div>
          <div className="footer-nama">H. Soni Daniswara, S.E.</div>
          <div className="footer-peran">Ketua Badan Kehormatan &amp; Anggota Komisi IV DPRD Kota Bandung · Dapil 5</div>
          <div className="footer-peran">{KONTAK_POSKO.namaPosko}</div>
        </div>
        <div className="footer-copy">
          Hatur nuhun sudah berkunjung. &copy; {new Date().getFullYear()} BANI MANTAP — Baraya Soni Mantap.
        </div>
      </div>
    </footer>
  );
}
