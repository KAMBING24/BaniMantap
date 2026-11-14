import Link from "next/link";
import { getBerita } from "@/lib/berita";
import { BeritaCard, BeritaProvider } from "@/components/n8n/Berita";
import { KpiCounters } from "@/components/n8n/KpiCounters";
import { getCapaian } from "@/lib/capaian";

export const dynamic = "force-dynamic"; // data dari database (cache 60 detik di lib/berita)

export default async function BerandaPage() {
  const [terbaru, cap] = await Promise.all([getBerita().then((b) => b.slice(0, 3)), getCapaian()]);
  return (
    <BeritaProvider>
    <section id="beranda" className="tab-pane active">
      {/* HERO */}
      <div className="hero-grid">
        <div className="hero-content">
          <div className="hero-badge-row">
            <span className="tag-badge badge-neon">DAPIL 5 // KOTA BANDUNG</span>
            <span className="tag-badge">KETUA BADAN KEHORMATAN</span>
            <span className="tag-badge">FRAKSI PKB</span>
          </div>

          <h1 className="hero-headline">
            BANI MANTAP // <br />
            <span className="accent">BERGERAK NYATA</span><br />
            BERSAMA RAKYAT
          </h1>

          <p className="hero-description">
            Portal transparansi dan rekam kinerja <strong>H. Soni Daniswara, S.E.</strong> dalam mengawal aspirasi pendidikan, hunian layak, penanganan sosial, serta etika kedewanan untuk warga Bojongloa Kaler, Astana Anyar, dan Regol.
          </p>

          <div className="hero-cta-group">
            <Link href="/cek-nik" className="btn-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
              CEK STATUS BANTUAN (NIK)
            </Link>
            <Link href="/aspirasi" className="btn-secondary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
              SAMPAIKAN ASPIRASI
            </Link>
          </div>
        </div>

        <div className="hero-image-wrap">
          <div className="hero-figure-container">
            <img src="/img/soni_hero.webp" fetchPriority="high" alt="H. Soni Daniswara, S.E." className="hero-photo-img" />
            <div className="hero-nameplate">
              <div className="nameplate-title">H. SONI DANISWARA, S.E.</div>
              <div className="nameplate-role">DPRD KOTA BANDUNG // KOMISI 4 & KETUA BADAN KEHORMATAN DPRD KOTA BANDUNG</div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI METRIC CARDS */}
      <div className="kpi-section">
        <div className="section-header-tag">
          <span className="tag-badge badge-neon">IKHTISAR KINERJA ADVOKASI // 2024-2026</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>[DATA TERVERIFIKASI LAPANGAN]</span>
        </div>

        <div className="kpi-grid">
          <div className="kpi-card crosshair-box">
            <div className="kpi-icon-wrap">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>
            </div>
            <div className="kpi-number neon-highlight kpi-counter" data-target={cap.pip.total.total}>{cap.pip.total.total.toLocaleString("id-ID")}</div>
            <div className="kpi-label">Penerima & Usulan PIP</div>
          </div>

          <div className="kpi-card crosshair-box">
            <div className="kpi-icon-wrap">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
            </div>
            <div className="kpi-number kpi-counter" data-target={cap.rutilahu.total} data-suffix=" UNIT">{cap.rutilahu.total} UNIT</div>
            <div className="kpi-label">Bedah Rumah Rutilahu</div>
          </div>

          <div className="kpi-card crosshair-box">
            <div className="kpi-icon-wrap">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="14" x="2" y="7" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
            </div>
            <div className="kpi-number kpi-counter" data-target={cap.pelatihan.total + cap.padatKarya.total}>{(cap.pelatihan.total + cap.padatKarya.total).toLocaleString("id-ID")}</div>
            <div className="kpi-label">Pelatihan & Padat Karya</div>
          </div>

          <div className="kpi-card crosshair-box">
            <div className="kpi-icon-wrap">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
            </div>
            <div className="kpi-number neon-highlight kpi-counter" data-target={cap.bongsor.total}>{cap.bongsor.total.toLocaleString("id-ID")}</div>
            <div className="kpi-label">Pendampingan Medis & Ambulan</div>
          </div>
        </div>
      </div>

      {/* FEED DOKUMENTASI AKSI */}
      <div className="feed-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
          <div>
            <div className="section-header-tag" style={{ marginBottom: '6px' }}>
              <span className="tag-badge badge-neon">AKSI LAPANGAN // TURUN KE DAPIL 5</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>[DOKUMENTASI TERKINI]</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', lineHeight: '1' }}>REKAM JEJAK AKSI TERBARU</h2>
          </div>
          <Link href="/berita" className="btn-secondary" style={{ fontSize: '12px', padding: '10px 16px' }}>
            LIHAT SEMUA DOKUMENTASI &rarr;
          </Link>
        </div>

        <div id="feed-highlight-grid" className="feed-grid">
          {terbaru.map((item) => <BeritaCard key={item.id} item={item} />)}
        </div>
      </div>
    </section>
      <KpiCounters />
    </BeritaProvider>
  );
}
