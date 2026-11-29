import type { Metadata } from "next";
import { CekNikForm } from "@/components/n8n/CekNikForm";

export const metadata: Metadata = { title: "Cek Status Bantuan (NIK) — H. Soni Daniswara, S.E." };

export default function CekNikPage() {
  return (
    <section id="cek-nik" className="tab-pane active">
      <div className="section-header-tag">
        <span className="tag-badge badge-neon">Cek mandiri untuk warga</span>
        <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>NIK Anda diperiksa aman di server, tidak disimpan</span>
      </div>

      <div className="search-terminal-box">
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 38px)', lineHeight: 1.15 }}>Cek status bantuan Anda</h2>
          <p style={{ fontSize: '16px', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.6 }}>
            Masukkan 16 digit NIK Anda. Sistem memeriksa seluruh program bantuan sekaligus, secara transparan dan aman.
          </p>
        </div>

        {/* Informasi cakupan, bukan tombol: semua program diperiksa sekaligus */}
        <ul className="cek-cakupan" aria-label="Program yang diperiksa" style={{ listStyle: "none", padding: 0 }}>
          {["PIP SD", "PIP SMP", "PIP SMA/SMK", "Bedah rumah", "KIP Kuliah", "Pelatihan & padat karya", "Alat bantu disabilitas"].map((k) => (
            <li key={k} className="tag-badge">{k}</li>
          ))}
        </ul>

        <CekNikForm />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px 16px', borderTop: '1px solid var(--border-color)', paddingTop: '16px', marginTop: '24px', fontSize: '14px', color: 'var(--text-muted)' }}>
          <span>Layanan Posko BANI MANTAP untuk warga Dapil 5 Kota Bandung</span>
          <span style={{ color: 'var(--accent-neon)', fontWeight: '700' }}>Semua program diperiksa sekaligus</span>
        </div>
      </div>
    </section>
  );
}
