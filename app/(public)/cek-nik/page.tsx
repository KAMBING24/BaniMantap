import type { Metadata } from "next";
import { CekNikForm } from "@/components/n8n/CekNikForm";

export const metadata: Metadata = { title: "Cek Status Bantuan (NIK) — H. Soni Daniswara, S.E." };

export default function CekNikPage() {
  return (
    <section id="cek-nik" className="tab-pane active">
      <div className="section-header-tag">
        <span className="tag-badge badge-neon">SISTEM VERIFIKASI MANDIRI WARGA</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>[PENCARIAN AMAN DI SERVER]</span>
      </div>

      <div className="search-terminal-box crosshair-box">
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '38px', lineHeight: '1' }}>CEK STATUS BANTUAN ANDA</h2>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '8px' }}>
            Masukkan 16 digit NIK Anda. Sistem memeriksa seluruh program bantuan sekaligus, secara transparan dan aman.
          </p>
        </div>

        {/* Informasi cakupan, bukan tombol: semua program diperiksa sekaligus */}
        <ul className="cek-cakupan" aria-label="Program yang diperiksa" style={{ listStyle: "none", padding: 0 }}>
          {["PIP SD", "PIP SMP", "PIP SMA/SMK", "BEDAH RUMAH", "KIP KULIAH", "PELATIHAN & PADAT KARYA", "ALAT BANTU DISABILITAS"].map((k) => (
            <li key={k} className="tag-badge">{k}</li>
          ))}
        </ul>

        <CekNikForm />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px 16px', borderTop: '1px solid var(--border-color)', paddingTop: '16px', marginTop: '24px', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
          <span>LAYANAN ADVOKASI & VERIFIKASI RESMI DAPIL 5 KOTA BANDUNG</span>
          <span style={{ color: 'var(--accent-neon)', fontWeight: '700' }}>AUTO-CROSSCHECK SEMUA JENJANG AKTIF</span>
        </div>
      </div>
    </section>
  );
}
