import Link from "next/link";
import type { Metadata } from "next";
import { KpiCounters } from "@/components/n8n/KpiCounters";
import { FilterProgram, PetaDapil } from "@/components/n8n/peta/PetaDapil";

export const metadata: Metadata = { title: "Capaian Kinerja — H. Soni Daniswara, S.E." };

export default function CapaianPage() {
  return (
    <>
    <section id="capaian" className="tab-pane active">
      <div className="section-header-tag">
        <span className="tag-badge badge-neon">PORTFOLIO PROGRAM NYATA</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>[REALISASI & USULAN TERPADU]</span>
      </div>

      <div className="filter-tabs-row">
        <button className="filter-btn active" data-filter="all">SEMUA PROGRAM</button>
        <button className="filter-btn" data-filter="pendidikan">PENDIDIKAN // PIP & KIP-K</button>
        <button className="filter-btn" data-filter="rutilahu">BEDAH RUMAH // RUTILAHU</button>
        <button className="filter-btn" data-filter="pelatihan">PELATIHAN & PADAT KARYA</button>
        <button className="filter-btn" data-filter="sosial">SOSIAL & AKSESIBILITAS</button>
      </div>

      <div className="program-cards-grid">
        {/* 01. CARD PIP */}
        <div className="program-card crosshair-box" data-category="pendidikan" data-regions="boler astar regol">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="tag-badge badge-neon">PENDIDIKAN</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-neon)', fontWeight: '700' }}>TOTAL: 8.588 SISWA</span>
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '26px' }}>PROGRAM INDONESIA PINTAR (PIP)</h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            Advokasi usulan beasiswa biaya sekolah bagi peserta didik di Kota Bandung jenjang Sekolah Dasar, Menengah Pertama, hingga Kejuruan/Atas.
          </p>
          
          <div className="progress-bar-row">
            <div className="progress-label-wrap">
              <span>TINGKAT SMA / SMK</span>
              <span style={{ color: 'var(--accent-neon)', fontWeight: '700' }}>4.784 Siswa (55%)</span>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: '55%' }}></div></div>
          </div>

          <div className="progress-bar-row">
            <div className="progress-label-wrap">
              <span>TINGKAT SD / MI / PAUD</span>
              <span style={{ color: 'var(--accent-neon)', fontWeight: '700' }}>2.628 Siswa (31%)</span>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: '31%' }}></div></div>
          </div>

          <div className="progress-bar-row">
            <div className="progress-label-wrap">
              <span>TINGKAT SMP / MTS</span>
              <span style={{ color: 'var(--accent-neon)', fontWeight: '700' }}>1.176 Siswa (14%)</span>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: '14%' }}></div></div>
          </div>

          <Link href="/cek-nik" className="btn-primary card-action-btn">
            CEK DAFTAR NAMA SISWA (NIK) &rarr;
          </Link>
        </div>

        {/* 02. CARD RUTILAHU */}
        <div className="program-card crosshair-box" data-category="rutilahu" data-regions="boler">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="tag-badge badge-neon">PERUMAHAN</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-neon)', fontWeight: '700' }}>TOTAL: 26 UNIT RUMAH</span>
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '26px' }}>BANTUAN BEDAH RUMAH (RUTILAHU)</h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            Program bantuan stimulan perbaikan rumah tidak layak huni (BSPS) bagi keluarga prasejahtera di 4 kelurahan wilayah Bojongloa Kaler.
          </p>

          <div className="progress-bar-row">
            <div className="progress-label-wrap">
              <span>KELURAHAN SUKA ASIH</span>
              <span style={{ color: 'var(--accent-neon)', fontWeight: '700' }}>10 Unit (38%)</span>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: '38%' }}></div></div>
          </div>

          <div className="progress-bar-row">
            <div className="progress-label-wrap">
              <span>KELURAHAN BABAKAN ASIH</span>
              <span style={{ color: 'var(--accent-neon)', fontWeight: '700' }}>9 Unit (35%)</span>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: '35%' }}></div></div>
          </div>

          <div className="progress-bar-row">
            <div className="progress-label-wrap">
              <span>KELURAHAN KOPO</span>
              <span style={{ color: 'var(--accent-neon)', fontWeight: '700' }}>5 Unit (19%)</span>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: '19%' }}></div></div>
          </div>

          <div className="progress-bar-row">
            <div className="progress-label-wrap">
              <span>KELURAHAN BABAKAN TAROGONG</span>
              <span style={{ color: 'var(--accent-neon)', fontWeight: '700' }}>2 Unit (8%)</span>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: '8%' }}></div></div>
          </div>

          <Link href="/cek-nik" className="btn-primary card-action-btn">
            CEK PENERIMA BEDAH RUMAH &rarr;
          </Link>
        </div>

        {/* 03. CARD PELATIHAN */}
        <div className="program-card crosshair-box" data-category="pelatihan" data-regions="boler astar regol">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="tag-badge badge-neon">TENAGA KERJA & EKRAF</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-neon)', fontWeight: '700' }}>924 ALUMNI KEJURUAN</span>
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '26px' }}>PELATIHAN KEAHLIAN KERJA & EKRAF</h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            Sertifikasi kejuruan praktis dan ekonomi kreatif untuk membuka lapangan kerja mandiri bagi pemuda, perempuan, dan UMKM di Dapil 5.
          </p>

          <div className="swiss-spec-grid">
            <div className="swiss-spec-item">
              <span className="swiss-spec-name">Barista Profesional</span>
              <span className="swiss-spec-val">169</span>
            </div>
            <div className="swiss-spec-item">
              <span className="swiss-spec-name">Tata Rias & MUA Pengantin</span>
              <span className="swiss-spec-val">152</span>
            </div>
            <div className="swiss-spec-item">
              <span className="swiss-spec-name">Public Speaking & Komunikasi</span>
              <span className="swiss-spec-val">119</span>
            </div>
            <div className="swiss-spec-item">
              <span className="swiss-spec-name">Pastry & Bakery Modern</span>
              <span className="swiss-spec-val">107</span>
            </div>
            <div className="swiss-spec-item">
              <span className="swiss-spec-name">Digital Marketing & Ads</span>
              <span className="swiss-spec-val">77</span>
            </div>
            <div className="swiss-spec-item">
              <span className="swiss-spec-name">Film, Animasi & Video</span>
              <span className="swiss-spec-val">42</span>
            </div>
            <div className="swiss-spec-item">
              <span className="swiss-spec-name">Desain Grafis & Sablon</span>
              <span className="swiss-spec-val">42</span>
            </div>
            <div className="swiss-spec-item">
              <span className="swiss-spec-name">Konten Kreator Digital</span>
              <span className="swiss-spec-val">40</span>
            </div>
            <div className="swiss-spec-item">
              <span className="swiss-spec-name">Kreasi Minuman Tren</span>
              <span className="swiss-spec-val">39</span>
            </div>
            <div className="swiss-spec-item">
              <span className="swiss-spec-name">Catering & Kuliner Kreatif</span>
              <span className="swiss-spec-val">38</span>
            </div>
          </div>

          <Link href="/cek-nik" className="btn-primary card-action-btn">
            CEK PESERTA PELATIHAN (NIK) &rarr;
          </Link>
        </div>

        {/* 04. CARD PADAT KARYA */}
        <div className="program-card crosshair-box" data-category="pelatihan" data-regions="boler">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="tag-badge badge-neon">INFRASTRUKTUR</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-neon)', fontWeight: '700' }}>116 PEKERJA LINGKUNGAN</span>
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '26px' }}>PADAT KARYA TUNAI LINGKUNGAN</h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            Pemberdayaan tenaga kerja lokal untuk perbaikan drainase, pavingisasi jalan gang, dan sanitasi permukiman di wilayah Bojongloa Kaler.
          </p>

          <div className="progress-bar-row">
            <div className="progress-label-wrap">
              <span>KELURAHAN KOPO (RW 01-06, 10, 11)</span>
              <span style={{ color: 'var(--accent-neon)', fontWeight: '700' }}>65 Pekerja (56%)</span>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: '56%' }}></div></div>
          </div>

          <div className="progress-bar-row">
            <div className="progress-label-wrap">
              <span>KELURAHAN SUKA ASIH (RW 01-04, 09, 10)</span>
              <span style={{ color: 'var(--accent-neon)', fontWeight: '700' }}>49 Pekerja (42%)</span>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: '42%' }}></div></div>
          </div>

          <div className="progress-bar-row">
            <div className="progress-label-wrap">
              <span>BABAKAN ASIH & TAROGONG</span>
              <span style={{ color: 'var(--accent-neon)', fontWeight: '700' }}>2 Pekerja (2%)</span>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: '6%' }}></div></div>
          </div>

          <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-color)', padding: '12px 14px', borderRadius: 'var(--radius-sm)', marginTop: '10px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-neon)', fontWeight: '700' }}>PEMBERDAYAAN EKONOMI MIKRO</div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: '1.5' }}>
              Upah harian tunai langsung disalurkan kepada warga pencari kerja dan kepala keluarga prasejahtera.
            </div>
          </div>

          <Link href="/cek-nik" className="btn-primary card-action-btn">
            CEK DATA PEKERJA PADAT KARYA &rarr;
          </Link>
        </div>

        {/* 05. CARD KIP KULIAH */}
        <div className="program-card crosshair-box" data-category="pendidikan" data-regions="boler astar regol">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="tag-badge badge-neon">PENDIDIKAN TINGGI</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-neon)', fontWeight: '700' }}>12 MAHASISWA SARJANA</span>
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '26px' }}>BEASISWA KIP KULIAH 2026</h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            Fasilitasi beasiswa sarjana penuh (bebas biaya kuliah & bantuan biaya hidup) bagi putra-putri berprestasi keluarga prasejahtera Dapil 5.
          </p>

          <div className="swiss-spec-grid">
            <div className="swiss-spec-item">
              <span className="swiss-spec-name">Desain Komunikasi Visual</span>
              <span className="swiss-spec-val">S1</span>
            </div>
            <div className="swiss-spec-item">
              <span className="swiss-spec-name">Ilmu Komunikasi & Humas</span>
              <span className="swiss-spec-val">S1</span>
            </div>
            <div className="swiss-spec-item">
              <span className="swiss-spec-name">Teknik Informatika & TI</span>
              <span className="swiss-spec-val">S1</span>
            </div>
            <div className="swiss-spec-item">
              <span className="swiss-spec-name">Manajemen & Akuntansi</span>
              <span className="swiss-spec-val">S1</span>
            </div>
          </div>

          <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-color)', padding: '12px 14px', borderRadius: 'var(--radius-sm)', marginTop: '10px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-neon)', fontWeight: '700' }}>AKSES KAMPUS & PRESTASI</div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: '1.5' }}>
              Membuka kesempatan meraih gelar sarjana tanpa kendala finansial untuk generasi penerus bangsa.
            </div>
          </div>

          <Link href="/cek-nik" className="btn-primary card-action-btn">
            CEK AJUAN KIP KULIAH (NIK) &rarr;
          </Link>
        </div>

        {/* 06. CARD DISABILITAS */}
        <div className="program-card crosshair-box" data-category="sosial" data-regions="boler">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="tag-badge badge-neon">INKLUSI & AKSESIBILITAS</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-neon)', fontWeight: '700' }}>3 USULAN REALISASI</span>
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '26px' }}>ALAT BANTU DISABILITAS</h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            Fasilitasi bantuan alat bantu mobilitas kursi roda bagi penyandang disabilitas fisik dan lansia keterbatasan gerak di Bojongloa Kaler.
          </p>

          <div className="swiss-recipient-list">
            <div className="swiss-recipient-row">
              <div className="swiss-recipient-info">
                <span className="swiss-recipient-name">Tatang Suwardi</span>
                <span className="swiss-recipient-sub">Jl. Kopo Gg. H. Saidin • RT 01 / RW 03 Babakan Asih</span>
              </div>
              <span className="swiss-recipient-badge">KURSI RODA</span>
            </div>
            <div className="swiss-recipient-row">
              <div className="swiss-recipient-info">
                <span className="swiss-recipient-name">Dede Tuti</span>
                <span className="swiss-recipient-sub">Bojong Asih 7 • RT 09 / RW 04 Babakan Tarogong</span>
              </div>
              <span className="swiss-recipient-badge">KURSI RODA</span>
            </div>
            <div className="swiss-recipient-row">
              <div className="swiss-recipient-info">
                <span className="swiss-recipient-name">Dedeh Setiadah</span>
                <span className="swiss-recipient-sub">Bojong Asih • RT 07 / RW 04 Babakan Tarogong</span>
              </div>
              <span className="swiss-recipient-badge">KURSI RODA</span>
            </div>
          </div>

          <Link href="/cek-nik" className="btn-primary card-action-btn">
            CEK STATUS NIK DISABILITAS &rarr;
          </Link>
        </div>

        {/* CARD AMBULAN & PENDAMPINGAN 893 KASUS (SWISS STREETWEAR EDITION) */}
        <div className="program-card crosshair-box" data-category="sosial" data-regions="boler astar regol" style={{ gridColumn: '1 / -1', gap: '24px' }}>
          
          {/* TOP META TAGS (SWISS HEADER) */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span className="tag-badge badge-neon">AKSI KEMANUSIAAN RIIL</span>
              <span className="tag-badge badge-solid">893 KASUS TERDATA // 2026</span>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-neon)', fontWeight: '700', letterSpacing: '0.08em' }}>
              [DAPIL 5 // BOJONGLOA KALER • ASTANAANYAR • REGOL]
            </span>
          </div>

          {/* HEADLINE & LEAD PARAGRAPH */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', letterSpacing: '0.02em', lineHeight: '1.1', margin: '0 0 10px 0', textTransform: 'uppercase' }}>
              REKAPITULASI PENDAMPINGAN MEDIS & AMBULAN BANI (2026)
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.65', maxWidth: '900px', margin: '0' }}>
              Aksi nyata pendampingan pasien prasejahtera, layanan armada ambulans siaga 24 jam untuk antar-jemput kontrol medis ke rumah sakit rujukan, fasilitasi advokasi kepesertaan UHC/BPJS Kesehatan, serta respon tanggap darurat medis bagi warga.
            </p>
          </div>

          {/* SWISS 4-METRIC STAT GRID */}
          <div className="swiss-stat-grid">
            <div className="swiss-stat-cell highlight">
              <span className="swiss-stat-num">893</span>
              <span className="swiss-stat-label">TOTAL PENDAMPINGAN</span>
              <span className="swiss-stat-desc">Kasus medis & kedaruratan tertangani sepanjang 2026</span>
            </div>
            <div className="swiss-stat-cell">
              <span className="swiss-stat-num">482+</span>
              <span className="swiss-stat-label">RUJUKAN AMBULANS</span>
              <span className="swiss-stat-desc">Antar-jemput pasien gawat darurat & kontrol rutin RS</span>
            </div>
            <div className="swiss-stat-cell">
              <span className="swiss-stat-num">230+</span>
              <span className="swiss-stat-label">ADVOKASI UHC / BPJS</span>
              <span className="swiss-stat-desc">Advokasi kepesertaan PBI & pembebasan administrasi RS</span>
            </div>
            <div className="swiss-stat-cell">
              <span className="swiss-stat-num">181+</span>
              <span className="swiss-stat-label">TANGGAP SOSIAL</span>
              <span className="swiss-stat-desc">Aksi darurat santunan keluarga duka & logistik kebakaran</span>
            </div>
          </div>

          {/* SWISS MODULAR MONTHLY TREND CHART */}
          <div className="swiss-trend-box crosshair-box">
            <div className="swiss-trend-header">
              <div className="swiss-trend-title">
                <span>DISTRIBUSI DATA TREN BULANAN // 2026</span>
                <span className="tag-badge badge-neon" style={{ fontSize: '11px', padding: '2px 8px' }}>PEAK: JANUARI (104)</span>
              </div>
              <div className="swiss-trend-meta">
                <span>RATA-RATA: <strong>89.3 KASUS/BULAN</strong></span>
                <span style={{ margin: '0 6px' }}>//</span>
                <span>STATUS: <strong>STANDBY 24/7</strong></span>
              </div>
            </div>

            <div className="swiss-chart-row">
              <div className="swiss-bar-item peak" title="Januari: 104 Pasien (Tertinggi)">
                <span className="swiss-bar-val">104</span>
                <div className="swiss-bar-track"><div className="swiss-bar-fill" style={{ height: '100%' }}></div></div>
                <span className="swiss-bar-month">JAN</span>
              </div>
              <div className="swiss-bar-item" title="Februari: 79 Pasien">
                <span className="swiss-bar-val">79</span>
                <div className="swiss-bar-track"><div className="swiss-bar-fill" style={{ height: '76%' }}></div></div>
                <span className="swiss-bar-month">FEB</span>
              </div>
              <div className="swiss-bar-item" title="Maret: 90 Pasien">
                <span className="swiss-bar-val">90</span>
                <div className="swiss-bar-track"><div className="swiss-bar-fill" style={{ height: '86.5%' }}></div></div>
                <span className="swiss-bar-month">MAR</span>
              </div>
              <div className="swiss-bar-item" title="April: 100 Pasien">
                <span className="swiss-bar-val">100</span>
                <div className="swiss-bar-track"><div className="swiss-bar-fill" style={{ height: '96.1%' }}></div></div>
                <span className="swiss-bar-month">APR</span>
              </div>
              <div className="swiss-bar-item" title="Mei: 80 Pasien">
                <span className="swiss-bar-val">80</span>
                <div className="swiss-bar-track"><div className="swiss-bar-fill" style={{ height: '76.9%' }}></div></div>
                <span className="swiss-bar-month">MEI</span>
              </div>
              <div className="swiss-bar-item" title="Juni: 91 Pasien">
                <span className="swiss-bar-val">91</span>
                <div className="swiss-bar-track"><div className="swiss-bar-fill" style={{ height: '87.5%' }}></div></div>
                <span className="swiss-bar-month">JUN</span>
              </div>
              <div className="swiss-bar-item" title="Juli: 83 Pasien">
                <span className="swiss-bar-val">83</span>
                <div className="swiss-bar-track"><div className="swiss-bar-fill" style={{ height: '79.8%' }}></div></div>
                <span className="swiss-bar-month">JUL</span>
              </div>
              <div className="swiss-bar-item" title="Agustus: 72 Pasien">
                <span className="swiss-bar-val">72</span>
                <div className="swiss-bar-track"><div className="swiss-bar-fill" style={{ height: '69.2%' }}></div></div>
                <span className="swiss-bar-month">AGU</span>
              </div>
              <div className="swiss-bar-item" title="September: 93 Pasien">
                <span className="swiss-bar-val">93</span>
                <div className="swiss-bar-track"><div className="swiss-bar-fill" style={{ height: '89.4%' }}></div></div>
                <span className="swiss-bar-month">SEP</span>
              </div>
              <div className="swiss-bar-item" title="Pelayanan Umum & Kasus Berjalan: 101 Pasien">
                <span className="swiss-bar-val" style={{ color: 'var(--accent-neon)' }}>101</span>
                <div className="swiss-bar-track" style={{ borderColor: 'var(--accent-neon)' }}><div className="swiss-bar-fill" style={{ height: '97.1%' }}></div></div>
                <span className="swiss-bar-month" style={{ color: 'var(--accent-neon)' }}>UMUM</span>
              </div>
            </div>
          </div>

          {/* SWISS 3-PILLAR SERVICE MATRIX */}
          <div className="swiss-service-grid">
            {/* PILLAR 1: RUJUKAN & AMBULANS */}
            <div className="swiss-service-card crosshair-box">
              <div className="swiss-service-header">
                <span className="swiss-service-tag">RUJUKAN & AMBULANS</span>
                <span className="swiss-service-badge">24 JAM</span>
              </div>
              <h4 className="swiss-service-title">RSHS, IMMANUEL & RSKIA</h4>
              <p className="swiss-service-desc">
                Antar-jemput pasien kritis dan rawat jalan kontrol rutin dengan armada ambulans gratis relawan Bongsor.
              </p>
              <div className="swiss-bullet-list">
                <div className="swiss-bullet-item">
                  <span className="glyph">//</span>
                  <span>Armada siaga gratis relawan Bongsor tanpa biaya BBM/sopir</span>
                </div>
                <div className="swiss-bullet-item">
                  <span className="glyph">//</span>
                  <span>Fasilitas tabung oksigen darurat & brankar standar evakuasi</span>
                </div>
                <div className="swiss-bullet-item">
                  <span className="glyph">//</span>
                  <span>Prioritas hemodialisa, kemoterapi, lansia & darurat anak</span>
                </div>
              </div>
            </div>

            {/* PILLAR 2: ADVOKASI KESEHATAN */}
            <div className="swiss-service-card crosshair-box">
              <div className="swiss-service-header">
                <span className="swiss-service-tag">ADVOKASI KESEHATAN</span>
                <span className="swiss-service-badge">KOMISI 4</span>
              </div>
              <h4 className="swiss-service-title">UHC & BPJS PBI DAERAH</h4>
              <p className="swiss-service-desc">
                Pengawalan hak jaminan kesehatan masyarakat prasejahtera yang tertahan administrasi atau tunggakan premi.
              </p>
              <div className="swiss-bullet-list">
                <div className="swiss-bullet-item">
                  <span className="glyph">//</span>
                  <span>Reaktivasi cepat BPJS PBI Daerah bagi pasien rawat inap darurat</span>
                </div>
                <div className="swiss-bullet-item">
                  <span className="glyph">//</span>
                  <span>Pendampingan pembebasan berkas pasien tertahan di rumah sakit</span>
                </div>
                <div className="swiss-bullet-item">
                  <span className="glyph">//</span>
                  <span>Sinergi pengawasan langsung dengan Dinas Kesehatan & RSUD</span>
                </div>
              </div>
            </div>

            {/* PILLAR 3: TANGGAP SOSIAL */}
            <div className="swiss-service-card crosshair-box">
              <div className="swiss-service-header">
                <span className="swiss-service-tag">TANGGAP SOSIAL</span>
                <span className="swiss-service-badge">DAPIL 5</span>
              </div>
              <h4 className="swiss-service-title">AKSI DARURAT KEMANUSIAAN</h4>
              <p className="swiss-service-desc">
                Pendampingan keluarga duka, bantuan logistik musibah kebakaran, dan giat sosial santunan akar rumput.
              </p>
              <div className="swiss-bullet-list">
                <div className="swiss-bullet-item">
                  <span className="glyph">//</span>
                  <span>Pendampingan keluarga duka & fasilitas armada mobil jenazah</span>
                </div>
                <div className="swiss-bullet-item">
                  <span className="glyph">//</span>
                  <span>Bantuan logistik darurat musibah bencana kebakaran & banjir</span>
                </div>
                <div className="swiss-bullet-item">
                  <span className="glyph">//</span>
                  <span>Giat santunan anak yatim & lansia dhuafa akar rumput Dapil 5</span>
                </div>
              </div>
            </div>
          </div>

          {/* SWISS ACTION CALLOUT BANNER */}
          <div className="swiss-action-banner crosshair-box">
            <div>
              <div className="swiss-action-title">BUTUH BANTUAN AMBULANS ATAU ADVOKASI KESEHATAN?</div>
              <div className="swiss-action-sub">
                Layanan ambulans dan advokasi kesehatan Fraksi PKS / H. Soni Daniswara, S.E. siaga untuk seluruh warga Dapil 5 tanpa pungutan biaya apapun.
              </div>
            </div>
            <Link href="/aspirasi" className="btn-primary" style={{ whiteSpace: 'nowrap' }}>
              LAPOR VIA FORM ASPIRASI &rarr;
            </Link>
          </div>

        </div>
      </div>

      {/* MAPCN UNIFIED SPLIT DASHBOARD (TERRITORIAL MATRIX) */}
      <div className="mapcn-card crosshair-box">
        {/* MAPCN HEADER BAR */}
        <div className="mapcn-header">
          <div className="mapcn-title-group">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span className="tag-badge badge-neon">PETA SEBARAN WILAYAH</span>
              <span id="osm-status-badge" className="tag-badge badge-solid" style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>DATA BATAS: MEMUAT...</span>
            </div>
            <h3 className="mapcn-title">DAPIL KOTA BANDUNG 5 // TERRITORIAL MATRIX</h3>
          </div>
          <div className="mapcn-pills" role="tablist">
            <button className="mapcn-pill-btn active" data-region="boler">BOJONGLOA KALER</button>
            <button className="mapcn-pill-btn" data-region="astar">ASTANA ANYAR</button>
            <button className="mapcn-pill-btn" data-region="regol">REGOL</button>
            <button className="mapcn-pill-btn" data-region="all">LIHAT SEMUA WILAYAH</button>
          </div>
        </div>



        {/* MAPCN SPLIT GRID (65% MAP | 35% REGION PANEL) */}
        <div className="mapcn-split">
          {/* LEFT: LEAFLET MAP CANVAS */}
          <div className="mapcn-map-pane">
            <div id="real-dapil-map" className="mapcn-map-element"></div>
          </div>

          {/* RIGHT: UNIFIED REGION DETAIL PANEL */}
          <div id="region-detail-display" className="mapcn-detail-pane"></div>
        </div>
      </div>
    </section>
      <KpiCounters />
      <FilterProgram />
      <PetaDapil />
    </>
  );
}
