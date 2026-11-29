import type { Metadata } from "next";
import { AspirasiForm, CekStatusAspirasi } from "@/components/n8n/AspirasiForm";

export const metadata: Metadata = { title: "Aspirasi Warga — H. Soni Daniswara, S.E." };

export default function AspirasiPage() {
  return (
    <section id="aspirasi" className="tab-pane active">
      <div className="section-header-tag">
        <span className="tag-badge badge-neon">Layanan aspirasi warga Dapil 5</span>
        <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Setiap laporan dicatat dan bisa dipantau</span>
      </div>

      <div style={{ maxWidth: '760px', margin: '32px auto 0' }}>
        <div className="narrative-block">
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 36px)', lineHeight: 1.15 }}>Sampaikan aduan &amp; aspirasi</h2>
          <p style={{ fontSize: '16px', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.6 }}>
            Setiap aduan yang masuk lewat formulir ini tersimpan di sistem Posko Advokasi H. Soni Daniswara, S.E. dengan nomor tiket untuk dipantau tindak lanjutnya.
          </p>
          <div className="aspirasi-quote-card">
            <div className="aspirasi-photo-frame">
              <img src="/img/soni_action.webp" loading="lazy" alt="H. Soni Daniswara, S.E. menyapa dengan salam" className="aspirasi-photo-img" />
            </div>
            <div>
              <div className="aspirasi-meta-label">Layanan advokasi terpadu · Komisi IV</div>
              <div className="aspirasi-quote-text">
                "Pintu aspirasi kami buka seluas-luasnya untuk warga Bojongloa Kaler, Astana Anyar, dan Regol. Setiap aduan akan kami catat dan kawal tindak lanjutnya."
              </div>
              <div className="aspirasi-quote-author">
                — H. Soni Daniswara, S.E.
              </div>
            </div>
          </div>

          <AspirasiForm />
        </div>
        <CekStatusAspirasi />
      </div>
    </section>
  );
}
