"use client";

import { useEffect, useRef, useState } from "react";
import type { GrupPin, KodeWilayah, PetaHandle, PilihanWilayah } from "./dapil-map";

export type SorotanPeta = Record<PilihanWilayah, { label: string; value: string; detail: string }[]>;
export type InfoKecamatan = Record<KodeWilayah, { nama: string; kelurahan: string[] }>;

// Muat skrip vendor MapLibre (versi lokal) satu kali saja
function muatSkrip(src: string, siap: () => boolean): Promise<void> {
  if (siap()) return Promise.resolve();
  const ada = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
  return new Promise((resolve, reject) => {
    const el = ada || Object.assign(document.createElement("script"), { src, async: true });
    el.addEventListener("load", () => resolve(), { once: true });
    el.addEventListener("error", () => reject(new Error(`gagal memuat ${src}`)), { once: true });
    if (!ada) document.head.appendChild(el);
  });
}

function muatCss(href: string) {
  if (document.querySelector(`link[href="${href}"]`)) return;
  const l = document.createElement("link");
  l.rel = "stylesheet";
  l.href = href;
  document.head.appendChild(l);
}

const URUTAN: PilihanWilayah[] = ["all", "boler", "astar", "regol"];
const GRUP: { g: GrupPin; label: string }[] = [
  { g: "posko", label: "Posko" },
  { g: "faskes", label: "RS & Puskesmas" },
  { g: "kantor", label: "Kantor Kecamatan" },
];

/** Kartu peta Dapil 5: tombol wilayah + peta + panel rincian (angka dari server, sama dengan kartu program). */
export function PetaDapil({ sorotan, kecamatan }: { sorotan: SorotanPeta; kecamatan: InfoKecamatan }) {
  const [wilayah, setWilayah] = useState<PilihanWilayah>("all");
  const [status, setStatus] = useState<"memuat" | "siap" | "gagal">("memuat");
  const [grupAktif, setGrupAktif] = useState<Record<GrupPin, boolean>>({ posko: true, faskes: true, kantor: true });
  const wadah = useRef<HTMLDivElement>(null);
  const peta = useRef<PetaHandle | null>(null);

  const kode = Object.keys(kecamatan) as KodeWilayah[];
  const nama = (k: PilihanWilayah) => (k === "all" ? "Semua Wilayah" : kecamatan[k].nama);

  useEffect(() => {
    let batal = false;
    const w = window as unknown as { maplibregl?: unknown };
    muatCss("/vendor/maplibre-gl.css");
    muatSkrip("/vendor/maplibre-gl.js", () => !!w.maplibregl)
      .then(() => import("./dapil-map"))
      .then((mod) => {
        if (batal || !wadah.current) return;
        const nm = Object.fromEntries(kode.map((k) => [k, kecamatan[k].nama])) as Record<KodeWilayah, string>;
        peta.current = mod.buatPeta(w.maplibregl, wadah.current, {
          nama: nm,
          onPilih: (k) => setWilayah(k),
          onSiap: (ok) => !batal && setStatus(ok ? "siap" : "gagal"),
        });
      })
      .catch((e) => {
        console.error("[peta]", e);
        if (!batal) setStatus("gagal");
      });
    return () => {
      batal = true;
      peta.current?.hapus();
      peta.current = null;
    };
    // kecamatan statis dari server; peta cukup dibuat sekali
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    peta.current?.pilih(wilayah);
    // Sorot kartu program yang terkait wilayah terpilih
    document.querySelectorAll<HTMLElement>(".program-card").forEach((card) => {
      const r = card.dataset.regions;
      const aktif = wilayah === "all" || !r || r.includes(wilayah);
      card.style.opacity = aktif ? "1" : "0.35";
      card.style.borderColor = wilayah !== "all" && r?.includes(wilayah) ? "var(--accent-neon)" : "";
    });
  }, [wilayah]);

  function ubahGrup(g: GrupPin) {
    const tampil = !grupAktif[g];
    setGrupAktif((s) => ({ ...s, [g]: tampil }));
    peta.current?.tampilkanGrup(g, tampil);
  }

  const kelurahan =
    wilayah === "all" ? kode.map((k) => `${kecamatan[k].nama} (${kecamatan[k].kelurahan.length} kel.)`) : kecamatan[wilayah].kelurahan;

  return (
    <div className="mapcn-card crosshair-box">
      <div className="mapcn-header">
        <div className="mapcn-title-group">
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span className="tag-badge badge-neon">PETA SEBARAN</span>
            {status !== "siap" && (
              <span className="tag-badge badge-solid" style={{ fontSize: 11, fontFamily: "var(--font-mono)" }}>
                {status === "memuat" ? "MEMUAT PETA..." : "PETA TIDAK TERSEDIA"}
              </span>
            )}
          </div>
          <h3 className="mapcn-title">CAPAIAN PER KECAMATAN DAPIL 5</h3>
        </div>
        <div className="mapcn-pills" role="group" aria-label="Pilih wilayah">
          {URUTAN.map((k) => (
            <button key={k} type="button" className={`mapcn-pill-btn${wilayah === k ? " active" : ""}`} aria-pressed={wilayah === k} onClick={() => setWilayah(k)}>
              {nama(k).toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="mapcn-split">
        <div className="mapcn-map-pane">
          <div id="real-dapil-map" ref={wadah} className="mapcn-map-element" role="region" aria-label="Peta batas kecamatan Dapil 5 Kota Bandung" />
          {status === "gagal" && (
            <div className="mapcn-map-fallback">Peta tidak dapat dimuat di perangkat ini. Rincian per kecamatan tetap tersedia di panel.</div>
          )}
          <div className="mapcn-legend" role="group" aria-label="Tampilkan titik">
            {GRUP.map(({ g, label }) => (
              <button key={g} type="button" className={`mapcn-legend-btn ${g}`} aria-pressed={grupAktif[g]} onClick={() => ubahGrup(g)}>
                <span className="mapcn-legend-dot" />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mapcn-detail-pane" aria-live="polite">
          <div>
            <div className="mapcn-detail-header">
              <div>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase" }}>
                  {wilayah === "all" ? "Ringkasan Dapil 5" : "Kecamatan"}
                </span>
                <h4 className="mapcn-district-name">{wilayah === "all" ? "SELURUH DAPIL 5 KOTA BANDUNG" : nama(wilayah).toUpperCase()}</h4>
                <div className="mapcn-district-sub">
                  <strong>{wilayah === "all" ? "Cakupan:" : `${kelurahan.length} kelurahan:`}</strong> {kelurahan.join(", ")}
                </div>
              </div>
            </div>
            <div className="mapcn-metrics-grid">
              {sorotan[wilayah].map((x) => (
                <div key={x.label} className="mapcn-metric-tile">
                  <span className="mapcn-metric-label">{x.label}</span>
                  <span className="mapcn-metric-value">{x.value}</span>
                  <span className="mapcn-metric-detail">{x.detail}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mapcn-detail-footer">
            <span>DIKAWAL KOMISI 4 DPRD KOTA BANDUNG</span>
            <span style={{ color: "var(--accent-neon)", fontWeight: 700 }}>H. SONI DANISWARA, S.E.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Filter kartu program (porting initCapaianFilters). */
export function FilterProgram() {
  useEffect(() => {
    const btns = Array.from(document.querySelectorAll<HTMLButtonElement>(".filter-btn"));
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".program-card"));
    const handlers = btns.map((btn) => {
      const h = () => {
        btns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const f = btn.dataset.filter;
        cards.forEach((c) => (c.style.display = f === "all" || c.dataset.category === f ? "flex" : "none"));
      };
      btn.addEventListener("click", h);
      return h;
    });
    return () => btns.forEach((b, i) => b.removeEventListener("click", handlers[i]));
  }, []);
  return null;
}
