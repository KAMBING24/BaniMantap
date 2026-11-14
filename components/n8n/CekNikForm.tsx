"use client";

import Link from "next/link";
import { useState } from "react";

type Hasil = {
  kategori: string;
  kategoriLabel: string;
  sumberId: string;
  nama: string;
  nikMasked: string;
  institusi: string | null;
  detail: string | null;
  kelurahan: string | null;
  rw: string | null;
  status: string | null;
  tahap: string | null;
};

type State =
  | { tipe: "awal" }
  | { tipe: "memuat" }
  | { tipe: "error"; pesan: string }
  | { tipe: "kosong" }
  | { tipe: "ada"; hasil: Hasil[] };

const mono = { fontFamily: "var(--font-mono)" } as const;

export function CekNikForm() {
  const [nik, setNik] = useState("");
  const [state, setState] = useState<State>({ tipe: "awal" });
  const digit = nik.replace(/\D/g, "");

  async function periksa(e?: React.FormEvent) {
    e?.preventDefault();
    if (digit.length !== 16) {
      setState({ tipe: "error", pesan: `MOHON MASUKKAN 16 DIGIT NIK LENGKAP — saat ini baru ${digit.length} digit.` });
      return;
    }
    setState({ tipe: "memuat" });
    try {
      const r = await fetch("/api/cek-nik", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ nik: digit }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) return setState({ tipe: "error", pesan: j.error || "Sistem sedang gangguan, coba lagi nanti." });
      setState(j.found ? { tipe: "ada", hasil: j.hasil } : { tipe: "kosong" });
    } catch {
      setState({ tipe: "error", pesan: "Tidak bisa terhubung ke server. Periksa koneksi internet Anda." });
    }
  }

  return (
    <>
      <form className="search-input-group" onSubmit={periksa}>
        <label htmlFor="nik-search-input" className="sr-only">NIK 16 digit</label>
        <input
          id="nik-search-input"
          className="search-input"
          placeholder="16 digit NIK Anda / siswa"
          inputMode="numeric"
          enterKeyHint="search"
          autoComplete="off"
          maxLength={19}
          value={nik}
          onChange={(e) => setNik(e.target.value.replace(/[^\d\s-]/g, ""))}
        />
        <button type="submit" className="btn-primary" style={{ whiteSpace: "nowrap" }} disabled={state.tipe === "memuat"}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
          {state.tipe === "memuat" ? "MEMERIKSA..." : "PERIKSA STATUS DATA"}
        </button>
      </form>

      <div className="search-result-display" aria-live="polite">
        {state.tipe === "awal" && (
          <div className="unverified-card">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
            <div style={{ ...mono, fontSize: 12, color: "var(--text-muted)" }}>Sistem pencarian siap. Masukkan 16 digit NIK lalu klik tombol Periksa.</div>
          </div>
        )}
        {state.tipe === "memuat" && (
          <div className="unverified-card">
            <div style={{ ...mono, fontSize: 13, color: "var(--accent-neon)", fontWeight: 700 }}>MEMERIKSA DATA DI SERVER...</div>
          </div>
        )}
        {state.tipe === "error" && (
          <div className="unverified-card">
            <div style={{ ...mono, fontSize: 13, color: "#ff4757", fontWeight: 700 }}>{state.pesan}</div>
          </div>
        )}
        {state.tipe === "kosong" && (
          <div className="unverified-card">
            <div style={{ ...mono, fontSize: 14, fontWeight: 700, color: "var(--text-primary)" }}>DATA NIK BELUM DITEMUKAN DI SELURUH KATEGORI</div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)", maxWidth: 500, lineHeight: 1.6 }}>
              NIK ini belum tercatat dalam usulan/realisasi tahap ini (PIP SD, SMP, SMA/SMK, KIP Kuliah, Rutilahu, Pelatihan &amp; Padat Karya, Alat Bantu Disabilitas). Jika Anda warga Dapil 5 dan membutuhkan bantuan advokasi, silakan sampaikan melalui formulir aspirasi.
            </div>
            <Link href="/aspirasi" className="btn-primary" style={{ marginTop: 8 }}>SAMPAIKAN ADUAN KE POSKO ADVOKASI</Link>
          </div>
        )}
        {state.tipe === "ada" &&
          state.hasil.map((m) => (
            <div key={`${m.kategori}-${m.sumberId}`} className="verified-card" style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap", borderBottom: "1px solid var(--border-color)", paddingBottom: 10 }}>
                <span className="tag-badge badge-solid">STATUS: TERVERIFIKASI // {m.kategoriLabel.toUpperCase()}</span>
                <span style={{ ...mono, fontSize: 11, color: "var(--accent-neon)", fontWeight: 700 }}>[ID: {m.sumberId}]</span>
              </div>
              <div>
                <div style={{ ...mono, fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase" }}>NAMA LENGKAP PENERIMA</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 26, color: "var(--text-primary)", letterSpacing: "0.02em" }}>{m.nama}</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginTop: 6 }}>
                <Kolom label="NIK (TERSENSOR)" nilai={m.nikMasked} neon />
                <Kolom label="SEKOLAH / PROGRAM / WILAYAH" nilai={m.institusi || "-"} />
                <Kolom label="RINCIAN" nilai={`${m.detail || m.kelurahan || "-"}${m.rw ? ` (RW ${m.rw})` : ""}`} />
                <Kolom label="STATUS PROGRAM" nilai={m.status || "Terdaftar / ACC"} neon />
              </div>
              <div style={{ marginTop: 12, paddingTop: 10, borderTop: "1px solid var(--border-color)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px 12px" }}>
                <span style={{ ...mono, fontSize: 11, color: "var(--text-muted)" }}>REKOMENDASI RESMI: H. SONI DANISWARA, S.E.</span>
                <span className="tag-badge badge-neon">TAHAP {m.tahap || "2026"}</span>
              </div>
            </div>
          ))}
      </div>
    </>
  );
}

function Kolom({ label, nilai, neon }: { label: string; nilai: string; neon?: boolean }) {
  return (
    <div>
      <div style={{ ...mono, fontSize: 11, color: "var(--text-muted)" }}>{label}</div>
      <div style={{ ...mono, fontSize: 13, fontWeight: 700, color: neon ? "var(--accent-neon)" : "var(--text-primary)" }}>{nilai}</div>
    </div>
  );
}
