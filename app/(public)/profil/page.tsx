import type { Metadata } from "next";

export const metadata: Metadata = { title: "Profil — H. Soni Daniswara, S.E." };

export default function ProfilPage() {
  return (
    <section id="profil" className="tab-pane active">
      <div className="section-header-tag">
        <span className="tag-badge badge-neon">Rekam jejak &amp; amanah rakyat</span>
        <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Anggota DPRD Kota Bandung 2024–2029</span>
      </div>

      <div className="profile-split">
        <div className="profile-sticky-card">
          <div className="profile-figure-wrap">
            <img src="/img/soni_formal.webp" loading="lazy" alt="H. Soni Daniswara, S.E. berjas resmi" className="profile-avatar-img" />
          </div>
          
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', lineHeight: '1', marginBottom: '4px' }}>
            H. Soni Daniswara, S.E.
          </h2>
          <div style={{ fontSize: '14px', color: 'var(--accent-neon)', fontWeight: '700', marginBottom: '12px' }}>
            Anggota DPRD Kota Bandung
          </div>

          <div style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
            <strong>Pendidikan:</strong> Sarjana Ekonomi (S.E.)<br />
            <strong>Fraksi:</strong> Partai Kebangkitan Bangsa (PKB)<br />
            <strong>Dapil:</strong> Kota Bandung 5 (Bojongloa Kaler, Astana Anyar, Regol)<br />
            <strong>Perolehan suara:</strong> 8.827 suara sah (terbanyak di Dapil)
          </div>

          <div className="role-box">
            <div style={{ fontSize: '13px', color: 'var(--accent-neon)', fontWeight: '700' }}>Jabatan di dewan</div>
            <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)', marginTop: '4px', lineHeight: 1.6 }}>
              • Ketua Badan Kehormatan DPRD Kota Bandung<br />
              • Anggota Komisi 4 (Kesejahteraan Rakyat)
            </div>
          </div>
        </div>

        <div>
          <div className="narrative-block">
            <span className="tag-badge badge-neon">Dua peran utama di dewan</span>
            <h3 style={{ fontSize: 'clamp(24px, 3vw, 32px)', lineHeight: 1.2, margin: '12px 0' }}>Menjaga marwah dewan, mengawal kesejahteraan warga</h3>
            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
              Sebagai <strong>Ketua Badan Kehormatan DPRD Kota Bandung</strong>, H. Soni Daniswara mengemban mandat tertinggi untuk menegakkan disiplin, kepatuhan kode etik, dan kehormatan seluruh anggota legislatif di Kota Bandung. Bersamaan dengan itu, melalui penugasan di <strong>Komisi 4 (Bidang Kesejahteraan Rakyat)</strong>, beliau mengawal langsung urusan vital warga: penuntasan putus sekolah melalui advokasi PIP/KIP, perbaikan hunian tidak layak huni (Rutilahu), fasilitas kesehatan dasar, dan pembukaan lapangan kerja berbasis vokasi.
            </p>
          </div>

          {/* VERTICAL TIMELINE */}
          <div className="section-header-tag" style={{ marginTop: '36px' }}>
            <span className="tag-badge">Perjalanan pengabdian</span>
            <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>2019 – sekarang</span>
          </div>

          <div className="timeline-track">
            <div className="timeline-item">
              <div className="timeline-node"></div>
              <div className="timeline-year">2019 · Lahirnya Relawan Bongsor</div>
              <div className="timeline-title">Kesehatan & Sosial Akar Rumput</div>
              <p className="timeline-text">
                Berawal dari kepedulian mendampingi warga prasejahtera yang kesulitan menjangkau layanan kesehatan. Dari situ lahir inisiatif mobil ambulans gratis, dengan turun langsung mengawal warga hingga rujukan rumah sakit.
              </p>
            </div>

            <div className="timeline-item">
              <div className="timeline-node"></div>
              <div className="timeline-year">Solidaritas · Memimpin komunitas</div>
              <div className="timeline-title">SOG Bandung Raya & TESPOIN</div>
              <p className="timeline-text">
                Dipercaya memimpin Scooter Owners Group (SOG) Indonesia Cabang Bandung Raya, menyatukan pemuda otomotif dalam aksi bakti sosial. Juga membina TESPOIN (Teknisi Ponsel Indonesia) untuk menumbuhkan wirausaha muda dan UMKM reparasi digital.
              </p>
            </div>

            <div className="timeline-item">
              <div className="timeline-node"></div>
              <div className="timeline-year">Titik balik · Dari relawan ke kebijakan publik</div>
              <div className="timeline-title">Masuk ke Sistem Pembuat Kebijakan</div>
              <p className="timeline-text">
                Sebagai relawan, kami bisa menolong banyak warga. Tapi di lapangan, kami juga sering berhadapan dengan aturan yang justru membatasi langkah menolong. Dari situ muncul kesadaran: untuk mengubah aturan, kita harus ada di tempat aturan itu dibuat.
              </p>
            </div>

            <div className="timeline-item">
              <div className="timeline-node"></div>
              <div className="timeline-year">2024 · Amanah rakyat di dewan</div>
              <div className="timeline-title">Ketua Badan Kehormatan DPRD Kota Bandung</div>
              <p className="timeline-text">
                Melalui Partai Kebangkitan Bangsa (PKB), meraih 8.827 suara sah di Dapil Kota Bandung 5. Kini mengemban amanah sebagai Ketua Badan Kehormatan DPRD Kota Bandung periode 2024–2029.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
