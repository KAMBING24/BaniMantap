import Link from "next/link";
import type { Metadata } from "next";
import { FilterProgram, PetaDapil } from "@/components/n8n/peta/PetaDapil";
import { KECAMATAN, getCapaian, sorotanWilayah, type DuaStatus, type Jumlah } from "@/lib/capaian";
import bongsorJson from "@/content/bongsor_layanan.json";

export const metadata: Metadata = { title: "Capaian Kinerja — H. Soni Daniswara, S.E." };
// Angka dibaca dari database; dihitung ulang paling lama tiap 5 menit
export const revalidate = 300;

const fmt = (n: number) => n.toLocaleString("id-ID");
const persen = (n: number, total: number) => (total ? Math.round((n / total) * 100) : 0);

// Rincian layanan Bongsor — dihitung dari tab DATA BONGSOR (scripts/extract_sederhana.py),
// bukan angka tulisan tangan. Kolom: PERAWATAN, TINDAK LANJUT NON-AKTIF, JAMINAN KESEHATAN.
const r = bongsorJson.rincian;
const RINCIAN_BONGSOR = [
  { n: r.rawat_inap, label: "Didampingi rawat inap", desc: "Pasien diantar & didampingi hingga dirawat inap di rumah sakit" },
  { n: r.rawat_jalan, label: "Rawat jalan / pulang", desc: "Pasien diantar berobat atau kontrol, lalu kembali ke rumah" },
  { n: r.uhc_ditindaklanjuti, label: "BPJS non-aktif dibantu", desc: "Jaminan tidak aktif ditindaklanjuti lewat UHC / PYOPD Pemkot" },
];

function Kepala({ tag, angka }: { tag: string; angka: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
      <span className="tag-badge badge-neon">{tag}</span>
      <span style={{ fontSize: 14, color: "var(--accent-neon)", fontWeight: 700 }}>{angka}</span>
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
      <div style={{ fontSize: 14, color: "var(--accent-neon)", fontWeight: 700 }}>{judul}</div>
      <div style={{ fontSize: 14, color: "var(--text-secondary)", marginTop: 2, lineHeight: 1.55 }}>{isi}</div>
    </div>
  );
}

export default async function CapaianPage() {
  const d = await getCapaian();
  const { pip, rutilahu, kip, pelatihan, padatKarya, disabilitas, bongsor, periode } = d;
  const th = (p: string) => (p ? ` ${p}` : ""); // " 2025–2026" atau kosong bila periode tidak diketahui

  // Pelatihan: 10 bidang terbesar, sisanya digabung supaya jumlahnya tetap = total
  const bidangUtama = pelatihan.bidang.slice(0, 10);
  const bidangLain = pelatihan.bidang.slice(10);
  if (bidangLain.length)
    bidangUtama.push({ nama: `${bidangLain.length} bidang lainnya`, n: bidangLain.reduce((a, b) => a + b.n, 0) });

  const maksBulan = Math.max(...bongsor.bulanan.map((b) => b.n), 1);
  const ringkas = [
    { n: pip.total.total, label: "Siswa PIP", sub: pip.total.acc ? `${fmt(pip.total.acc)} sudah ACC` : "Penerima & usulan" },
    { n: rutilahu.total, label: "Rumah dibedah", sub: rutilahu.terealisasi ? `${fmt(rutilahu.terealisasi)} sudah selesai` : "Rutilahu Bojongloa Kaler" },
    { n: pelatihan.total, label: "Peserta pelatihan", sub: `${pelatihan.bidang.length} bidang keahlian` },
    { n: padatKarya.total, label: "Pekerja padat karya", sub: "Upah tunai harian" },
    { n: kip.total, label: "Usulan KIP Kuliah", sub: `Calon mahasiswa${th(periode.kip)}` },
    { n: bongsor.total, label: "Pendampingan medis", sub: `Ambulans & sosial${th(periode.bongsor)}` },
  ];

  return (
    <>
      <section id="capaian" className="tab-pane active">
        <div className="section-header-tag" style={{ flexWrap: "wrap", gap: 8 }}>
          <span className="tag-badge badge-neon">Capaian kinerja{th(periode.semua)}</span>
          <span style={{ fontSize: 14, color: "var(--text-muted)" }}>Yang sudah terealisasi dan yang masih diusulkan</span>
        </div>

        <div className="capaian-ringkas" aria-label="Ringkasan capaian">
          {ringkas.map((r) => (
            <div className="kpi-card" key={r.label}>
              <div className="kpi-number">{fmt(r.n)}</div>
              <div className="kpi-label">{r.label}</div>
              <div className="kpi-sub">{r.sub}</div>
            </div>
          ))}
        </div>

        <div className="filter-tabs-row" role="group" aria-label="Saring program">
          <button className="filter-btn active" data-filter="all">Semua program</button>
          <button className="filter-btn" data-filter="pendidikan">Pendidikan</button>
          <button className="filter-btn" data-filter="rutilahu">Bedah rumah</button>
          <button className="filter-btn" data-filter="pelatihan">Pelatihan &amp; padat karya</button>
          <button className="filter-btn" data-filter="sosial">Sosial &amp; kesehatan</button>
        </div>

        <div className="program-cards-grid">
          {/* PIP */}
          <div className="program-card" data-category="pendidikan" data-regions="boler astar regol">
            <Kepala tag="Pendidikan" angka={`${fmt(pip.total.total)} siswa`} />
            <h3 style={{ fontSize: 24 }}>Program Indonesia Pintar (PIP)</h3>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Pengawalan usulan beasiswa biaya sekolah bagi siswa SD, SMP, hingga SMA/SMK di Kota Bandung.
            </p>
            <StatusPip s={pip.total} />
            {[
              { label: "SMA / SMK / SLB", s: pip.sma },
              { label: "SD", s: pip.sd },
              { label: "SMP", s: pip.smp },
            ]
              .sort((a, b) => b.s.total - a.s.total)
              .map((x) => <Batang key={x.label} label={x.label} n={x.s.total} total={pip.total.total} satuan="siswa" />)}
            <Link href="/cek-nik" className="btn-primary card-action-btn">Cek nama siswa (NIK) &rarr;</Link>
          </div>

          {/* RUTILAHU */}
          <div className="program-card" data-category="rutilahu" data-regions="boler regol">
            <Kepala tag="Perumahan" angka={`${fmt(rutilahu.total)} rumah`} />
            <h3 style={{ fontSize: 24 }}>Bedah rumah (Rutilahu)</h3>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Bantuan perbaikan rumah tidak layak huni bagi keluarga prasejahtera, terutama di Kecamatan Bojongloa Kaler.
            </p>
            {rutilahu.terealisasi + rutilahu.berjalan + rutilahu.akanBerjalan > 0 && (
              <div className="capaian-status-row" style={{ marginTop: -4 }}>
                <span>Selesai: <strong>{rutilahu.terealisasi}</strong></span>
                <span>Dikerjakan: <strong>{rutilahu.berjalan}</strong></span>
                <span>Akan dikerjakan: <strong>{rutilahu.akanBerjalan}</strong></span>
              </div>
            )}
            {rutilahu.perKelurahan.map((x) => (
              <Batang key={x.nama} label={`Kel. ${x.nama}`} n={x.n} total={rutilahu.total} satuan="rumah" />
            ))}
            <Link href="/cek-nik" className="btn-primary card-action-btn">Cek penerima bedah rumah &rarr;</Link>
          </div>

          {/* PELATIHAN */}
          <div className="program-card" data-category="pelatihan" data-regions="boler astar regol">
            <Kepala tag="Tenaga kerja & ekraf" angka={`${fmt(pelatihan.total)} peserta`} />
            <h3 style={{ fontSize: 24 }}>Pelatihan keahlian kerja</h3>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Pelatihan keterampilan bersertifikat untuk membuka peluang kerja & usaha bagi pemuda, perempuan, dan UMKM. Jumlah peserta per bidang:
            </p>
            <DaftarAngka items={bidangUtama} satuan="orang" />
            <Link href="/cek-nik" className="btn-primary card-action-btn">Cek peserta pelatihan (NIK) &rarr;</Link>
          </div>

          {/* PADAT KARYA */}
          <div className="program-card" data-category="pelatihan" data-regions="boler">
            <Kepala tag="Lingkungan" angka={`${fmt(padatKarya.total)} pekerja`} />
            <h3 style={{ fontSize: 24 }}>Padat karya tunai</h3>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Warga setempat dipekerjakan untuk membersihkan drainase, memperbaiki paving gang, dan merapikan fasilitas umum di Bojongloa Kaler.
            </p>
            {padatKarya.perWilayah.map((x) => (
              <Batang key={x.nama} label={`Kel. ${x.nama}`} n={x.n} total={padatKarya.total} satuan="pekerja" />
            ))}
            <Catatan judul="Upah tunai harian" isi="Upah dibayarkan langsung kepada warga pencari kerja dan kepala keluarga prasejahtera." />
            <Link href="/cek-nik" className="btn-primary card-action-btn">Cek data pekerja padat karya &rarr;</Link>
          </div>

          {/* KIP KULIAH */}
          <div className="program-card" data-category="pendidikan" data-regions="boler astar">
            <Kepala tag="Pendidikan tinggi" angka={`${fmt(kip.total)} usulan`} />
            <h3 style={{ fontSize: 24 }}>Usulan KIP Kuliah{th(periode.kip)}</h3>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Pengusulan beasiswa kuliah (bebas biaya kuliah & bantuan biaya hidup) bagi lulusan SMA/SMK dari keluarga prasejahtera. Asal calon mahasiswa:
            </p>
            {kip.perKelurahan.length > 0 ? (
              <DaftarAngka items={kip.perKelurahan.map((x) => ({ ...x, nama: `Kel. ${x.nama}` }))} satuan="orang" />
            ) : null}
            <Catatan judul="Status: diusulkan" isi="Penetapan penerima KIP Kuliah diputuskan oleh kampus & Kemendikbudristek." />
            <Link href="/cek-nik" className="btn-primary card-action-btn">Cek usulan KIP Kuliah (NIK) &rarr;</Link>
          </div>

          {/* DISABILITAS — tanpa nama & alamat penerima (data pribadi warga rentan) */}
          <div className="program-card" data-category="sosial" data-regions="boler">
            <Kepala tag="Inklusi & aksesibilitas" angka={`${fmt(disabilitas.total)} usulan disetujui`} />
            <h3 style={{ fontSize: 24 }}>Kursi roda untuk disabilitas</h3>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Pengusulan kursi roda bagi penyandang disabilitas fisik dan lansia yang sulit berjalan di Bojongloa Kaler.
            </p>
            {disabilitas.perKelurahan.length > 0 && (
              <DaftarAngka items={disabilitas.perKelurahan.map((x) => ({ ...x, nama: `Kel. ${x.nama}` }))} satuan="kursi roda" />
            )}
            <Catatan judul="Data penerima dilindungi" isi="Nama dan alamat penerima tidak ditampilkan. Penerima dapat mengecek statusnya sendiri dengan NIK." />
            <Link href="/cek-nik" className="btn-primary card-action-btn">Cek status dengan NIK &rarr;</Link>
          </div>

          {/* BONGSOR */}
          <div className="program-card" data-category="sosial" data-regions="boler astar regol" style={{ gridColumn: "1 / -1", gap: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <span className="tag-badge badge-neon">Kesehatan &amp; sosial</span>
                <span className="tag-badge badge-solid">{fmt(bongsor.total)} kasus{th(periode.bongsor)}</span>
              </div>
              <span style={{ fontSize: 14, color: "var(--text-muted)", fontWeight: 600 }}>
                Bojongloa Kaler · Astana Anyar · Regol
              </span>
            </div>

            <div>
              <h3 style={{ fontSize: "clamp(24px, 3vw, 32px)", lineHeight: 1.2, margin: "0 0 10px 0" }}>
                Pendampingan medis &amp; ambulans Relawan Bongsor
              </h3>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.65, maxWidth: 900, margin: 0 }}>
                Pendampingan pasien prasejahtera: ambulans siaga 24 jam untuk antar-jemput ke rumah sakit, pengurusan BPJS Kesehatan, serta bantuan darurat bagi warga.
              </p>
            </div>

            <div className="swiss-stat-grid">
              <div className="swiss-stat-cell highlight">
                <span className="swiss-stat-num">{fmt(bongsor.total)}</span>
                <span className="swiss-stat-label">Total pendampingan</span>
                <span className="swiss-stat-desc">Kasus medis & darurat yang ditangani{periode.bongsor ? ` selama ${periode.bongsor}` : ""}{bongsor.perTahun.length > 1 ? ` (${bongsor.perTahun.map((t) => `${t.nama}: ${fmt(t.n)}`).join(" · ")})` : ""}</span>
              </div>
              {RINCIAN_BONGSOR.map((r) => (
                <div className="swiss-stat-cell" key={r.label}>
                  <span className="swiss-stat-num">{fmt(r.n)}</span>
                  <span className="swiss-stat-label">{r.label}</span>
                  <span className="swiss-stat-desc">{r.desc}</span>
                </div>
              ))}
            </div>

            <div className="swiss-trend-box">
              <div className="swiss-trend-header">
                <div className="swiss-trend-title">
                  <span>Jumlah pendampingan per bulan{th(periode.bongsor)}</span>
                  <span className="tag-badge badge-neon">
                    Tertinggi: {bongsor.tertinggi.nama} ({bongsor.tertinggi.n})
                  </span>
                </div>
                <div className="swiss-trend-meta">
                  <span>Rata-rata <strong>{bongsor.rataRata} kasus per bulan</strong></span>
                  <span style={{ margin: "0 6px" }} aria-hidden="true">·</span>
                  <span>Ambulans <strong>siaga 24 jam</strong></span>
                </div>
              </div>

              {/* Banyak bulan (lintas tahun): batang tidak dihimpit — di layar sempit grafik digeser ke samping */}
              <div className={`swiss-chart-row${bongsor.bulanan.length > 12 ? " banyak" : ""}`} role="img" aria-label={`Grafik pendampingan per bulan ${periode.bongsor}`}>
                {bongsor.bulanan.map((b, i) => {
                  const [bln, thn] = b.nama.split(" ");
                  const tandaiTahun = thn && (i === 0 || bln === "Januari");
                  return (
                    <div key={b.nama} className={`swiss-bar-item${b.nama === bongsor.tertinggi.nama ? " peak" : ""}`} title={`${b.nama}: ${b.n} kasus`}>
                      <span className="swiss-bar-val">{b.n}</span>
                      <div className="swiss-bar-track"><div className="swiss-bar-fill" style={{ height: `${(b.n / maksBulan) * 100}%` }} /></div>
                      <span className="swiss-bar-month">
                        {bln.slice(0, 3)}
                        <span className="swiss-bar-tahun">{tandaiTahun ? `'${thn.slice(2)}` : " "}</span>
                      </span>
                    </div>
                  );
                })}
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
                  tag: "Rujukan & ambulans", badge: "24 jam", judul: "Antar-jemput ke rumah sakit",
                  desc: "Antar-jemput pasien kritis dan kontrol rutin dengan ambulans gratis relawan Bongsor.",
                  poin: ["Gratis, tanpa biaya bensin atau sopir", "Dilengkapi tabung oksigen & tandu evakuasi", "Prioritas cuci darah, kemoterapi, lansia & anak"],
                },
                {
                  tag: "Advokasi kesehatan", badge: "Komisi IV", judul: "BPJS PBI & UHC daerah",
                  desc: "Mengawal hak jaminan kesehatan warga prasejahtera yang terkendala administrasi atau tunggakan iuran.",
                  poin: ["Pengaktifan cepat BPJS PBI untuk pasien rawat inap darurat", "Pendampingan pasien yang tertahan administrasi rumah sakit", "Koordinasi langsung dengan Dinas Kesehatan & RSUD"],
                },
                {
                  tag: "Tanggap sosial", badge: "Dapil 5", judul: "Bantuan darurat",
                  desc: "Pendampingan keluarga duka, bantuan logistik musibah, dan santunan warga.",
                  poin: ["Pendampingan keluarga duka & mobil jenazah", "Bantuan logistik korban kebakaran & banjir", "Santunan anak yatim & lansia dhuafa"],
                },
              ].map((p) => (
                <div className="swiss-service-card" key={p.tag}>
                  <div className="swiss-service-header">
                    <span className="swiss-service-tag">{p.tag}</span>
                    <span className="swiss-service-badge">{p.badge}</span>
                  </div>
                  <h4 className="swiss-service-title">{p.judul}</h4>
                  <p className="swiss-service-desc">{p.desc}</p>
                  <div className="swiss-bullet-list">
                    {p.poin.map((t) => (
                      <div className="swiss-bullet-item" key={t}><span className="glyph" aria-hidden="true">•</span><span>{t}</span></div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="swiss-action-banner">
              <div>
                <div className="swiss-action-title">Butuh ambulans atau bantuan BPJS?</div>
                <div className="swiss-action-sub">
                  Layanan ambulans dan advokasi kesehatan H. Soni Daniswara, S.E. (Fraksi PKB) gratis untuk seluruh warga Dapil 5.
                </div>
              </div>
              <Link href="/aspirasi" className="btn-primary swiss-action-btn">Lapor lewat form aspirasi &rarr;</Link>
            </div>
          </div>
        </div>

        {/* PETA */}
        <PetaDapil sorotan={sorotanWilayah(d)} kecamatan={KECAMATAN} />
        {d.sumber === "berkas" && <div className="capaian-sumber">Sebagian rincian sementara tidak tersedia; angka total diambil dari arsip data terakhir.</div>}
      </section>
      <FilterProgram />
    </>
  );
}
