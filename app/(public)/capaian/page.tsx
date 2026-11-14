import Link from "next/link";
import type { Metadata } from "next";
import { FilterProgram, PetaDapil } from "@/components/n8n/peta/PetaDapil";
import { getCapaian, sorotanWilayah, type DuaStatus, type Jumlah } from "@/lib/capaian";

export const metadata: Metadata = { title: "Capaian Kinerja — H. Soni Daniswara, S.E." };
// Angka dibaca dari database; dihitung ulang paling lama tiap 5 menit
export const revalidate = 300;

const fmt = (n: number) => n.toLocaleString("id-ID");
const persen = (n: number, total: number) => (total ? Math.round((n / total) * 100) : 0);
const mono = { fontFamily: "var(--font-mono)" } as const;

// Rincian layanan Bongsor dari rekap relawan (belum ada di berkas data; totalnya = 893)
const RINCIAN_BONGSOR = [
  { n: 482, label: "RUJUKAN AMBULANS", desc: "Antar-jemput pasien gawat darurat & kontrol rutin ke rumah sakit" },
  { n: 230, label: "ADVOKASI UHC / BPJS", desc: "Pengurusan kepesertaan BPJS PBI & keringanan biaya rumah sakit" },
  { n: 181, label: "TANGGAP SOSIAL", desc: "Santunan keluarga duka & bantuan logistik musibah kebakaran" },
];

function Kepala({ tag, angka }: { tag: string; angka: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
      <span className="tag-badge badge-neon">{tag}</span>
      <span style={{ ...mono, fontSize: 11, color: "var(--accent-neon)", fontWeight: 700 }}>{angka}</span>
    </div>
  );
}

function Batang({ label, n, total, satuan }: { label: string; n: number; total: number; satuan: string }) {
  const p = persen(n, total);
  return (
    <div className="progress-bar-row">
      <div className="progress-label-wrap">
        <span>{label}</span>
        <span style={{ color: "var(--accent-neon)", fontWeight: 700 }}>{fmt(n)} {satuan} ({p}%)</span>
      </div>
      <div className="progress-track"><div className="progress-fill" style={{ width: `${Math.max(p, 2)}%` }} /></div>
    </div>
  );
}

function StatusPip({ s }: { s: DuaStatus }) {
  if (!s.acc && !s.usulan) return null;
  return (
    <div className="capaian-status-row" style={{ marginTop: -4 }}>
      <span>Sudah ACC: <strong>{fmt(s.acc)}</strong></span>
      <span>Masih usulan: <strong>{fmt(s.usulan)}</strong></span>
    </div>
  );
}

function DaftarAngka({ items, satuan }: { items: Jumlah[]; satuan: string }) {
  return (
    <div className="swiss-spec-grid">
      {items.map((x) => (
        <div className="swiss-spec-item" key={x.nama}>
          <span className="swiss-spec-name">{x.nama}</span>
          <span className="swiss-spec-val">{fmt(x.n)} <small style={{ fontSize: 11, fontWeight: 400, color: "var(--text-muted)" }}>{satuan}</small></span>
        </div>
      ))}
    </div>
  );
}

function Catatan({ judul, isi }: { judul: string; isi: string }) {
  return (
    <div style={{ background: "var(--bg-surface)", border: "1px solid var(--border-color)", padding: "12px 14px", borderRadius: "var(--radius-sm)", marginTop: 10 }}>
      <div style={{ ...mono, fontSize: 11, color: "var(--accent-neon)", fontWeight: 700 }}>{judul}</div>
      <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 2, lineHeight: 1.5 }}>{isi}</div>
    </div>
  );
}

export default async function CapaianPage() {
  const d = await getCapaian();
  const { pip, rutilahu, kip, pelatihan, padatKarya, disabilitas, bongsor } = d;

  // Pelatihan: 10 bidang terbesar, sisanya digabung supaya jumlahnya tetap = total
  const bidangUtama = pelatihan.bidang.slice(0, 10);
  const bidangLain = pelatihan.bidang.slice(10);
  if (bidangLain.length)
    bidangUtama.push({ nama: `${bidangLain.length} bidang lainnya`, n: bidangLain.reduce((a, b) => a + b.n, 0) });

  const maksBulan = Math.max(...bongsor.bulanan.map((b) => b.n), 1);
  const ringkas = [
    { n: pip.total.total, label: "Siswa PIP", sub: pip.total.acc ? `${fmt(pip.total.acc)} sudah ACC` : "Penerima & usulan" },
    { n: rutilahu.total, label: "Rumah Dibedah", sub: rutilahu.terealisasi ? `${fmt(rutilahu.terealisasi)} sudah selesai` : "Rutilahu Bojongloa Kaler" },
    { n: pelatihan.total, label: "Peserta Pelatihan", sub: `${pelatihan.bidang.length} bidang keahlian` },
    { n: padatKarya.total, label: "Pekerja Padat Karya", sub: "Upah tunai harian" },
    { n: kip.total, label: "Usulan KIP Kuliah", sub: "Calon mahasiswa 2026" },
    { n: bongsor.total, label: "Pendampingan Medis", sub: "Ambulans & sosial 2026" },
  ];

  return (
    <>
      <section id="capaian" className="tab-pane active">
        <div className="section-header-tag" style={{ flexWrap: "wrap", gap: 8 }}>
          <span className="tag-badge badge-neon">CAPAIAN KINERJA</span>
          <span style={{ ...mono, fontSize: 11, color: "var(--text-muted)" }}>[SUDAH TEREALISASI & MASIH DIUSULKAN]</span>
        </div>

        <div className="capaian-ringkas" aria-label="Ringkasan capaian">
          {ringkas.map((r) => (
            <div className="kpi-card crosshair-box" key={r.label}>
              <div className="kpi-number neon-highlight">{fmt(r.n)}</div>
              <div className="kpi-label">{r.label}</div>
              <div className="kpi-sub">{r.sub}</div>
            </div>
          ))}
        </div>

        <div className="filter-tabs-row" role="group" aria-label="Saring program">
          <button className="filter-btn active" data-filter="all">SEMUA PROGRAM</button>
          <button className="filter-btn" data-filter="pendidikan">PENDIDIKAN</button>
          <button className="filter-btn" data-filter="rutilahu">BEDAH RUMAH</button>
          <button className="filter-btn" data-filter="pelatihan">PELATIHAN & PADAT KARYA</button>
          <button className="filter-btn" data-filter="sosial">SOSIAL & KESEHATAN</button>
        </div>

        <div className="program-cards-grid">
          {/* PIP */}
          <div className="program-card crosshair-box" data-category="pendidikan" data-regions="boler astar regol">
            <Kepala tag="PENDIDIKAN" angka={`TOTAL: ${fmt(pip.total.total)} SISWA`} />
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 26 }}>PROGRAM INDONESIA PINTAR (PIP)</h3>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Pengawalan usulan beasiswa biaya sekolah bagi siswa SD, SMP, hingga SMA/SMK di Kota Bandung.
            </p>
            <StatusPip s={pip.total} />
            {[
              { label: "SMA / SMK", s: pip.sma },
              { label: "SD / MI", s: pip.sd },
              { label: "SMP / MTS", s: pip.smp },
            ]
              .sort((a, b) => b.s.total - a.s.total)
              .map((x) => <Batang key={x.label} label={x.label} n={x.s.total} total={pip.total.total} satuan="Siswa" />)}
            <Link href="/cek-nik" className="btn-primary card-action-btn">CEK NAMA SISWA (NIK) &rarr;</Link>
          </div>

          {/* RUTILAHU */}
          <div className="program-card crosshair-box" data-category="rutilahu" data-regions="boler">
            <Kepala tag="PERUMAHAN" angka={`TOTAL: ${fmt(rutilahu.total)} RUMAH`} />
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 26 }}>BEDAH RUMAH (RUTILAHU)</h3>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Bantuan perbaikan rumah tidak layak huni bagi keluarga prasejahtera di Kecamatan Bojongloa Kaler.
            </p>
            {rutilahu.terealisasi + rutilahu.berjalan + rutilahu.akanBerjalan > 0 && (
              <div className="capaian-status-row" style={{ marginTop: -4 }}>
                <span>Selesai: <strong>{rutilahu.terealisasi}</strong></span>
                <span>Dikerjakan: <strong>{rutilahu.berjalan}</strong></span>
                <span>Akan dikerjakan: <strong>{rutilahu.akanBerjalan}</strong></span>
              </div>
            )}
            {rutilahu.perKelurahan.map((x) => (
              <Batang key={x.nama} label={`KEL. ${x.nama.toUpperCase()}`} n={x.n} total={rutilahu.total} satuan="Rumah" />
            ))}
            <Link href="/cek-nik" className="btn-primary card-action-btn">CEK PENERIMA BEDAH RUMAH &rarr;</Link>
          </div>

          {/* PELATIHAN */}
          <div className="program-card crosshair-box" data-category="pelatihan" data-regions="boler astar regol">
            <Kepala tag="TENAGA KERJA & EKRAF" angka={`${fmt(pelatihan.total)} PESERTA`} />
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 26 }}>PELATIHAN KEAHLIAN KERJA</h3>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Pelatihan keterampilan bersertifikat untuk membuka peluang kerja & usaha bagi pemuda, perempuan, dan UMKM. Jumlah peserta per bidang:
            </p>
            <DaftarAngka items={bidangUtama} satuan="orang" />
            <Link href="/cek-nik" className="btn-primary card-action-btn">CEK PESERTA PELATIHAN (NIK) &rarr;</Link>
          </div>

          {/* PADAT KARYA */}
          <div className="program-card crosshair-box" data-category="pelatihan" data-regions="boler">
            <Kepala tag="LINGKUNGAN" angka={`${fmt(padatKarya.total)} PEKERJA`} />
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 26 }}>PADAT KARYA TUNAI</h3>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Warga setempat dipekerjakan untuk membersihkan drainase, memperbaiki paving gang, dan merapikan fasilitas umum di Bojongloa Kaler.
            </p>
            {padatKarya.perWilayah.map((x) => (
              <Batang key={x.nama} label={`KEL. ${x.nama.toUpperCase()}`} n={x.n} total={padatKarya.total} satuan="Pekerja" />
            ))}
            <Catatan judul="UPAH TUNAI HARIAN" isi="Upah dibayarkan langsung kepada warga pencari kerja dan kepala keluarga prasejahtera." />
            <Link href="/cek-nik" className="btn-primary card-action-btn">CEK DATA PEKERJA PADAT KARYA &rarr;</Link>
          </div>

          {/* KIP KULIAH */}
          <div className="program-card crosshair-box" data-category="pendidikan" data-regions="boler astar">
            <Kepala tag="PENDIDIKAN TINGGI" angka={`${fmt(kip.total)} USULAN`} />
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 26 }}>USULAN KIP KULIAH 2026</h3>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Pengusulan beasiswa kuliah (bebas biaya kuliah & bantuan biaya hidup) bagi lulusan SMA/SMK dari keluarga prasejahtera. Asal calon mahasiswa:
            </p>
            {kip.perKelurahan.length > 0 ? (
              <DaftarAngka items={kip.perKelurahan.map((x) => ({ ...x, nama: `Kel. ${x.nama}` }))} satuan="orang" />
            ) : null}
            <Catatan judul="STATUS: DIUSULKAN" isi="Penetapan penerima KIP Kuliah diputuskan oleh kampus & Kemendikbudristek." />
            <Link href="/cek-nik" className="btn-primary card-action-btn">CEK USULAN KIP KULIAH (NIK) &rarr;</Link>
          </div>

          {/* DISABILITAS — tanpa nama & alamat penerima (data pribadi warga rentan) */}
          <div className="program-card crosshair-box" data-category="sosial" data-regions="boler">
            <Kepala tag="INKLUSI & AKSESIBILITAS" angka={`${fmt(disabilitas.total)} USULAN DISETUJUI`} />
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 26 }}>KURSI RODA UNTUK DISABILITAS</h3>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Pengusulan kursi roda bagi penyandang disabilitas fisik dan lansia yang sulit berjalan di Bojongloa Kaler.
            </p>
            {disabilitas.perKelurahan.length > 0 && (
              <DaftarAngka items={disabilitas.perKelurahan.map((x) => ({ ...x, nama: `Kel. ${x.nama}` }))} satuan="kursi roda" />
            )}
            <Catatan judul="DATA PENERIMA DILINDUNGI" isi="Nama dan alamat penerima tidak ditampilkan. Penerima dapat mengecek statusnya sendiri dengan NIK." />
            <Link href="/cek-nik" className="btn-primary card-action-btn">CEK STATUS DENGAN NIK &rarr;</Link>
          </div>

          {/* BONGSOR */}
          <div className="program-card crosshair-box" data-category="sosial" data-regions="boler astar regol" style={{ gridColumn: "1 / -1", gap: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <span className="tag-badge badge-neon">KESEHATAN & SOSIAL</span>
                <span className="tag-badge badge-solid">{fmt(bongsor.total)} KASUS // 2026</span>
              </div>
              <span style={{ ...mono, fontSize: 11, color: "var(--accent-neon)", fontWeight: 700, letterSpacing: "0.08em" }}>
                [BOJONGLOA KALER • ASTANAANYAR • REGOL]
              </span>
            </div>

            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 32, letterSpacing: "0.02em", lineHeight: 1.1, margin: "0 0 10px 0", textTransform: "uppercase" }}>
                PENDAMPINGAN MEDIS & AMBULANS BANI (2026)
              </h3>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.65, maxWidth: 900, margin: 0 }}>
                Pendampingan pasien prasejahtera: ambulans siaga 24 jam untuk antar-jemput ke rumah sakit, pengurusan BPJS Kesehatan, serta bantuan darurat bagi warga.
              </p>
            </div>

            <div className="swiss-stat-grid">
              <div className="swiss-stat-cell highlight">
                <span className="swiss-stat-num">{fmt(bongsor.total)}</span>
                <span className="swiss-stat-label">TOTAL PENDAMPINGAN</span>
                <span className="swiss-stat-desc">Kasus medis & darurat yang ditangani sepanjang 2026</span>
              </div>
              {RINCIAN_BONGSOR.map((r) => (
                <div className="swiss-stat-cell" key={r.label}>
                  <span className="swiss-stat-num">{fmt(r.n)}</span>
                  <span className="swiss-stat-label">{r.label}</span>
                  <span className="swiss-stat-desc">{r.desc}</span>
                </div>
              ))}
            </div>

            <div className="swiss-trend-box crosshair-box">
              <div className="swiss-trend-header">
                <div className="swiss-trend-title">
                  <span>JUMLAH PENDAMPINGAN PER BULAN // 2026</span>
                  <span className="tag-badge badge-neon" style={{ fontSize: 11, padding: "2px 8px" }}>
                    TERTINGGI: {bongsor.tertinggi.nama.toUpperCase()} ({bongsor.tertinggi.n})
                  </span>
                </div>
                <div className="swiss-trend-meta">
                  <span>RATA-RATA: <strong>{bongsor.rataRata} KASUS/BULAN</strong></span>
                  <span style={{ margin: "0 6px" }}>//</span>
                  <span>AMBULANS: <strong>SIAGA 24 JAM</strong></span>
                </div>
              </div>

              <div className="swiss-chart-row">
                {bongsor.bulanan.map((b) => (
                  <div key={b.nama} className={`swiss-bar-item${b.nama === bongsor.tertinggi.nama ? " peak" : ""}`} title={`${b.nama}: ${b.n} kasus`}>
                    <span className="swiss-bar-val">{b.n}</span>
                    <div className="swiss-bar-track"><div className="swiss-bar-fill" style={{ height: `${(b.n / maksBulan) * 100}%` }} /></div>
                    <span className="swiss-bar-month">{b.nama.slice(0, 3).toUpperCase()}</span>
                  </div>
                ))}
              </div>
              {bongsor.lainnya.length > 0 && (
                <div className="capaian-sumber" style={{ marginTop: 12 }}>
                  Ditambah {bongsor.lainnya.map((l) => `${l.n} kasus ${l.nama}`).join(", ")} yang tidak tercatat per bulan.
                </div>
              )}
            </div>

            <div className="swiss-service-grid">
              {[
                {
                  tag: "RUJUKAN & AMBULANS", badge: "24 JAM", judul: "RSHS, IMMANUEL & RSKIA",
                  desc: "Antar-jemput pasien kritis dan kontrol rutin dengan ambulans gratis relawan Bongsor.",
                  poin: ["Gratis, tanpa biaya bensin atau sopir", "Dilengkapi tabung oksigen & tandu evakuasi", "Prioritas cuci darah, kemoterapi, lansia & anak"],
                },
                {
                  tag: "ADVOKASI KESEHATAN", badge: "KOMISI 4", judul: "BPJS PBI & UHC DAERAH",
                  desc: "Mengawal hak jaminan kesehatan warga prasejahtera yang terkendala administrasi atau tunggakan iuran.",
                  poin: ["Pengaktifan cepat BPJS PBI untuk pasien rawat inap darurat", "Pendampingan pasien yang tertahan administrasi rumah sakit", "Koordinasi langsung dengan Dinas Kesehatan & RSUD"],
                },
                {
                  tag: "TANGGAP SOSIAL", badge: "DAPIL 5", judul: "BANTUAN DARURAT",
                  desc: "Pendampingan keluarga duka, bantuan logistik musibah, dan santunan warga.",
                  poin: ["Pendampingan keluarga duka & mobil jenazah", "Bantuan logistik korban kebakaran & banjir", "Santunan anak yatim & lansia dhuafa"],
                },
              ].map((p) => (
                <div className="swiss-service-card crosshair-box" key={p.tag}>
                  <div className="swiss-service-header">
                    <span className="swiss-service-tag">{p.tag}</span>
                    <span className="swiss-service-badge">{p.badge}</span>
                  </div>
                  <h4 className="swiss-service-title">{p.judul}</h4>
                  <p className="swiss-service-desc">{p.desc}</p>
                  <div className="swiss-bullet-list">
                    {p.poin.map((t) => (
                      <div className="swiss-bullet-item" key={t}><span className="glyph">//</span><span>{t}</span></div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="swiss-action-banner crosshair-box">
              <div>
                <div className="swiss-action-title">BUTUH AMBULANS ATAU BANTUAN BPJS?</div>
                <div className="swiss-action-sub">
                  Layanan ambulans dan advokasi kesehatan H. Soni Daniswara, S.E. (Fraksi PKB) gratis untuk seluruh warga Dapil 5.
                </div>
              </div>
              <Link href="/aspirasi" className="btn-primary" style={{ whiteSpace: "nowrap" }}>LAPOR LEWAT FORM ASPIRASI &rarr;</Link>
            </div>
          </div>
        </div>

        {/* PETA */}
        <div className="mapcn-card crosshair-box">
          <div className="mapcn-header">
            <div className="mapcn-title-group">
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <span className="tag-badge badge-neon">PETA SEBARAN</span>
                <span id="osm-status-badge" className="tag-badge badge-solid" style={{ fontSize: 11, fontFamily: "var(--font-mono)", letterSpacing: "0.05em" }}>MEMUAT PETA...</span>
              </div>
              <h3 className="mapcn-title">CAPAIAN PER KECAMATAN DAPIL 5</h3>
            </div>
            <div className="mapcn-pills" role="tablist">
              <button className="mapcn-pill-btn active" data-region="boler">BOJONGLOA KALER</button>
              <button className="mapcn-pill-btn" data-region="astar">ASTANA ANYAR</button>
              <button className="mapcn-pill-btn" data-region="regol">REGOL</button>
              <button className="mapcn-pill-btn" data-region="all">SEMUA WILAYAH</button>
            </div>
          </div>
          <div className="mapcn-split">
            <div className="mapcn-map-pane">
              <div id="real-dapil-map" className="mapcn-map-element"></div>
            </div>
            <div id="region-detail-display" className="mapcn-detail-pane"></div>
          </div>
        </div>
        {d.sumber === "berkas" && <div className="capaian-sumber">Sebagian rincian sementara tidak tersedia; angka total diambil dari arsip data terakhir.</div>}
      </section>
      <FilterProgram />
      <PetaDapil sorotan={sorotanWilayah(d)} />
    </>
  );
}
