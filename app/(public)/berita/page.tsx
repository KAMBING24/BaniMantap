import type { Metadata } from "next";
import { getBerita } from "@/lib/berita";
import { BeritaProvider } from "@/components/n8n/Berita";
import { BeritaArsip } from "@/components/n8n/BeritaArsip";

export const metadata: Metadata = { title: "Berita & Aksi — H. Soni Daniswara, S.E." };
export const dynamic = "force-dynamic"; // data dari database (cache 60 detik di lib/berita)

export default async function BeritaPage() {
  const items = await getBerita();
  return (
    <BeritaProvider>
    <section id="berita" className="tab-pane active">
      <div className="section-header-tag">
        <span className="tag-badge badge-neon">DOKUMENTASI AKSI // BERITA LAPANGAN</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>[JEJARING REKAM JEJAK DAPIL 5]</span>
      </div>

      {/* BANNER AKUN RESMI INSTAGRAM */}
      <div className="berita-ig-banner crosshair-box">
        <div className="berita-ig-profile">
          <img src="/img/soni_avatar.webp" alt="Kang Soni Daniswara" className="berita-ig-avatar" />
          <div>
            <div className="berita-ig-handle">
              @sonidaniswara
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-neon)" strokeWidth="2.5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
            </div>
            <div className="berita-ig-sub">AKUN RESMI INSTAGRAM • KETUA BADAN KEHORMATAN DPRD KOTA BANDUNG & ANGGOTA KOMISI 4</div>
          </div>
        </div>
        <a href="https://www.instagram.com/sonidaniswara/" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ whiteSpace: 'nowrap' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
          IKUTI DI INSTAGRAM &rarr;
        </a>
      </div>

      <BeritaArsip items={items} />
    </section>
    </BeritaProvider>
  );
}
