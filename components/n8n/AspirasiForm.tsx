"use client";

import { useState } from "react";
import { KATEGORI_ASPIRASI, KECAMATAN_ASPIRASI } from "@/lib/aspirasi-opsi";

type Errors = Partial<Record<string, string[]>>;
const mono = { fontFamily: "var(--font-mono)" } as const;

/** Grup tombol pilihan (radio). Opsi pertama terpilih bawaan, sama seperti dropdown sebelumnya. */
function Pilihan({
  nama,
  label,
  opsi,
  lebarMin,
  tampil = (v) => v,
  ariaProps,
  galat,
}: {
  nama: string;
  label: string;
  opsi: readonly string[];
  lebarMin: number;
  tampil?: (v: string) => string;
  ariaProps: Record<string, unknown>;
  galat: React.ReactNode;
}) {
  return (
    <fieldset className="pilihan-group">
      <legend className="form-label">{label}</legend>
      <div className="pilihan-grid" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(${lebarMin}px, 100%), 1fr))` }}>
        {opsi.map((v, i) => (
          <label key={v} className="pilihan-opsi">
            <input type="radio" name={nama} value={v} defaultChecked={i === 0} {...ariaProps} />
            <span>{tampil(v)}</span>
          </label>
        ))}
      </div>
      {galat}
    </fieldset>
  );
}

export function AspirasiForm() {
  const [kirim, setKirim] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [gagal, setGagal] = useState<string | null>(null);
  const [tiket, setTiket] = useState<{ id: string; nama: string } | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setKirim(true);
    setErrors({});
    setGagal(null);
    try {
      const r = await fetch("/api/aspirasi", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const j = await r.json().catch(() => ({}));
      if (r.status === 201 && j.trackingId) {
        setTiket({ id: j.trackingId, nama: String(data.nama || "") });
        form.reset();
      } else {
        if (j.fields) setErrors(j.fields);
        setGagal(j.error || "Aspirasi belum terkirim. Mohon coba lagi.");
      }
    } catch {
      setGagal("Tidak bisa terhubung ke server. Aspirasi Anda BELUM terkirim, periksa koneksi lalu coba lagi.");
    } finally {
      setKirim(false);
    }
  }

  const err = (k: string) =>
    errors[k]?.[0] ? (
      <div id={`err-${k}`} role="alert" style={{ ...mono, fontSize: 12, color: "#ff4757", marginTop: 4 }}>{errors[k]![0]}</div>
    ) : null;
  const aria = (k: string) => (errors[k]?.[0] ? { "aria-invalid": true, "aria-describedby": `err-${k}` } : {});

  if (tiket) {
    return (
      <div className="verified-card" style={{ marginTop: 16 }} aria-live="polite">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span className="tag-badge badge-solid">ASPIRASI TERSIMPAN</span>
          <span style={{ ...mono, fontSize: 15, fontWeight: 700, color: "var(--accent-neon)" }}>{tiket.id}</span>
        </div>
        <div style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, marginTop: 6 }}>
          Terima kasih Bapak/Ibu <strong>{tiket.nama}</strong>. Aspirasi Anda sudah <strong>tersimpan di sistem Posko Advokasi</strong> H. Soni Daniswara, S.E.
          Catat nomor tiket di atas untuk memantau tindak lanjutnya.
        </div>
        <div style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, marginTop: 6 }}>
          Laporan nomor tiket <strong>{tiket.id}</strong> telah disampaikan. Tindak lanjut berikutnya kami sampaikan melalui nomor WhatsApp yang Anda cantumkan.
        </div>
        <button className="btn-secondary" style={{ marginTop: 12 }} onClick={() => setTiket(null)}>KIRIM ASPIRASI LAIN</button>
      </div>
    );
  }

  return (
    <form id="aspirasi-form" onSubmit={onSubmit} noValidate>
      {/* Jebakan bot: tidak terlihat oleh manusia */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }} />

      <div className="form-group">
        <label htmlFor="asp-nama" className="form-label">Nama Lengkap Pelapor *</label>
        <input type="text" id="asp-nama" name="nama" className="form-control" placeholder="Contoh: Budi Setiawan" required maxLength={100} autoComplete="name" {...aria("nama")} />
        {err("nama")}
      </div>

      <div className="form-group">
        <label htmlFor="asp-wa" className="form-label">Nomor WhatsApp Aktif *</label>
        <input type="tel" id="asp-wa" name="kontak" className="form-control" placeholder="Contoh: 081234567890" required inputMode="tel" autoComplete="tel" {...aria("kontak")} />
        {err("kontak")}
      </div>

      {/* Pilihan sedikit → tombol pilihan yang langsung terlihat (bukan dropdown bawaan browser
          yang di HP tampil kecil, menjorok, dan memotong teks panjang). Nama kolom tetap sama. */}
      <Pilihan nama="kecamatan" label="Kecamatan Asal *" opsi={KECAMATAN_ASPIRASI} lebarMin={130} tampil={(k) => (k === "Lainnya" ? "Lainnya (Kota Bandung)" : k)} ariaProps={aria("kecamatan")} galat={err("kecamatan")} />

      <div className="form-group">
        <label htmlFor="asp-kel" className="form-label">Kelurahan &amp; RT/RW</label>
        <input type="text" id="asp-kel" name="kelurahan" className="form-control" placeholder="Contoh: Babakan Asih, RT 04 RW 02" maxLength={120} {...aria("kelurahan")} />
        {err("kelurahan")}
      </div>

      <Pilihan nama="kategori" label="Kategori Permasalahan *" opsi={KATEGORI_ASPIRASI} lebarMin={240} ariaProps={aria("kategori")} galat={err("kategori")} />

      <div className="form-group">
        <label htmlFor="asp-pesan" className="form-label">Uraian Aspirasi / Aduan *</label>
        <textarea id="asp-pesan" name="pesan" className="form-control" placeholder="Tuliskan kendala atau aspirasi yang ingin Anda sampaikan secara jelas..." required maxLength={2000} {...aria("pesan")} />
        {err("pesan")}
      </div>

      {gagal && (
        <div className="unverified-card" role="alert" style={{ marginBottom: 12 }}>
          <div style={{ ...mono, fontSize: 13, color: "#ff4757", fontWeight: 700 }}>{gagal}</div>
        </div>
      )}

      <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: 16 }} disabled={kirim}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
        {kirim ? "MENGIRIM..." : "KIRIM LAPORAN ASPIRASI KE POSKO"}
      </button>
    </form>
  );
}

// Kalimat untuk warga: tidak menampilkan tanggal "diperbarui" agar tidak terkesan sudah ditindak sebelum dibaca tim
const KALIMAT_STATUS: Record<string, string> = {
  Masuk: "telah disampaikan ke Posko Advokasi",
  Diproses: "sedang ditindaklanjuti oleh Tim Advokasi",
  "Diteruskan ke Dinas": "telah diteruskan ke dinas terkait",
  Selesai: "telah selesai ditindaklanjuti",
  Ditolak: "tidak dapat kami tindak lanjuti",
};
const INFO_WA = "Tindak lanjut berikutnya kami sampaikan melalui nomor WhatsApp yang tertera di laporan.";

export function CekStatusAspirasi() {
  const [id, setId] = useState("");
  const [hasil, setHasil] = useState<{ ok: boolean; teks: string } | null>(null);

  async function cek(e: React.FormEvent) {
    e.preventDefault();
    setHasil(null);
    const r = await fetch(`/api/aspirasi?id=${encodeURIComponent(id.trim())}`).catch(() => null);
    const j = r ? await r.json().catch(() => ({})) : {};
    if (r?.ok) {
      setHasil({ ok: true, teks: `Laporan nomor tiket ${j.trackingId} ${KALIMAT_STATUS[j.status] || "telah disampaikan ke Posko Advokasi"}. ${INFO_WA}` });
    } else setHasil({ ok: false, teks: j.error || "Tidak bisa terhubung ke server." });
  }

  return (
    <form onSubmit={cek} className="narrative-block crosshair-box" style={{ marginTop: 24 }}>
      <label htmlFor="asp-cek" style={{ fontFamily: "var(--font-display)", fontSize: 24 }}>CEK STATUS ASPIRASI</label>
      <div className="search-input-group" style={{ marginTop: 10 }}>
        <input id="asp-cek" className="search-input" placeholder="Contoh: ASP-2026-7K3QH9XA" value={id} onChange={(e) => setId(e.target.value.toUpperCase())} maxLength={20} autoCapitalize="characters" autoCorrect="off" spellCheck={false} enterKeyHint="search" />
        <button type="submit" className="btn-secondary" style={{ whiteSpace: "nowrap" }}>CEK STATUS</button>
      </div>
      {hasil && (
        <div aria-live="polite" style={{ ...mono, fontSize: 13, fontWeight: 700, marginTop: 10, color: hasil.ok ? "var(--accent-neon)" : "#ff4757" }}>{hasil.teks}</div>
      )}
    </form>
  );
}
