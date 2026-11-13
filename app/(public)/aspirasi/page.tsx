import type { Metadata } from "next";
import { AspirasiForm, CekStatusAspirasi } from "@/components/n8n/AspirasiForm";

export const metadata: Metadata = { title: "Aspirasi Warga — H. Soni Daniswara, S.E." };

export default function AspirasiPage() {
  return (
    <section id="aspirasi" className="tab-pane active">
      <div className="section-header-tag">
        <span className="tag-badge badge-neon">KANAL LAYANAN RESMI WARGA DAPIL 5</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>[ARSIP PENGAWASAN DEWAN]</span>
      </div>

      <div style={{ maxWidth: '760px', margin: '32px auto 0' }}>
        <div className="narrative-block crosshair-box">
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '36px', lineHeight: '1' }}>SAMPAIKAN ADUAN & ASPIRASI</h2>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '8px' }}>
            Setiap aduan yang masuk lewat formulir ini tersimpan di sistem Posko Advokasi H. Soni Daniswara, S.E. dengan Nomor Tiket untuk dipantau tindak lanjutnya.
          </p>
          <div className="aspirasi-quote-card crosshair-box">
            <div className="aspirasi-photo-frame">
              <img src="/img/soni_action.webp" loading="lazy" alt="H. Soni Daniswara Salam Santun" className="aspirasi-photo-img" />
            </div>
            <div>
              <div className="aspirasi-meta-label">LAYANAN ADVOKASI TERPADU // KOMISI 4</div>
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
