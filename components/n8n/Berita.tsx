"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { BeritaItem } from "@/lib/berita";
import { tanpaEmoji } from "@/lib/teks";

// ---------------------------------------------------------------------------
// Konteks: kartu mana pun bisa membuka modal pratinjau
// ---------------------------------------------------------------------------
const ModalCtx = createContext<(item: BeritaItem) => void>(() => {});

export function BeritaProvider({ children }: { children: React.ReactNode }) {
  const [item, setItem] = useState<BeritaItem | null>(null);
  return (
    <ModalCtx.Provider value={setItem}>
      {children}
      <BeritaModal item={item} onClose={() => setItem(null)} />
    </ModalCtx.Provider>
  );
}

const isReel = (b: BeritaItem) => b.type === "reel" || !!b.shortcode;
const hasVideo = (b: BeritaItem) => /\.(mp4|webm|mov)(\?|$)/i.test(b.video_url || "");
const igUrl = (b: BeritaItem) => b.instagram_url || "https://www.instagram.com/sonidaniswara/";
const fmt = (v: unknown) => (v === null || v === undefined || v === "" ? "–" : String(v));

const IkonKoran = ({ w = 11 }: { w?: number }) => (
  <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" /><path d="M18 14h-8" /><path d="M15 18h-5" /><path d="M10 6h8v4h-8V6Z" /></svg>
);
const IkonIg = ({ w = 14 }: { w?: number }) => (
  <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
);

// ---------------------------------------------------------------------------
// Kartu kegiatan gaya hangat (Beranda) — membuka modal pratinjau yang sama
// ---------------------------------------------------------------------------
export function KartuKegiatan({ item }: { item: BeritaItem }) {
  const buka = useContext(ModalCtx);
  const reel = isReel(item);
  const artikel = item.type === "article";
  const jenis = reel ? "Video" : artikel ? "Liputan media" : "Kegiatan";
  const aksi = reel ? "Tonton video" : artikel ? "Baca liputan" : "Lihat kegiatan";
  const judul = tanpaEmoji(item.judul);
  return (
    <article
      className="b-kartu"
      role="button"
      tabIndex={0}
      onClick={() => buka(item)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), buka(item))}
      aria-label={`${aksi}: ${judul}`}
    >
      <div className="b-kartu-foto">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.thumbnail}
          alt=""
          loading="lazy"
          onError={(e) => {
            const img = e.currentTarget;
            if (!img.dataset.fallback) {
              img.dataset.fallback = "1";
              img.src = "/img/soni_formal.webp";
            }
          }}
        />
        {reel && (
          <span className="b-kartu-putar" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5Z" /></svg>
          </span>
        )}
      </div>
      <div className="b-kartu-isi">
        <div className="b-kartu-meta">
          <span className="b-pil">{jenis}</span>
          <span>{item.tanggal}</span>
        </div>
        <h3 className="b-kartu-judul">{judul}</h3>
        <p className="b-kartu-ringkas">{tanpaEmoji(item.ringkasan)}</p>
        <span className="b-kartu-aksi">
          {aksi}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </span>
      </div>
    </article>
  );
}

// ---------------------------------------------------------------------------
// Kartu berita
// ---------------------------------------------------------------------------
export function BeritaCard({ item }: { item: BeritaItem }) {
  const buka = useContext(ModalCtx);
  const reel = isReel(item);
  const artikel = item.type === "article";
  const sumber = item.source || (reel ? "Instagram" : "Posko Advokasi");
  const badge = item.source_badge || sumber.toUpperCase();
  const hover = reel ? "TONTON REEL DI WEB" : artikel ? `BACA DI ${sumber.toUpperCase()}` : "BACA PREVIEW";
  const aksi = reel ? "PUTAR REEL →" : artikel ? "BACA LIPUTAN →" : "PREVIEW →";

  return (
    <article
      className="feed-card crosshair-box"
      role="button"
      tabIndex={0}
      onClick={() => buka(item)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), buka(item))}
      aria-label={`${reel ? "Putar reel" : "Baca"}: ${item.judul}`}
    >
      <div className="feed-thumb-wrap">
        {reel ? (
          <div className="feed-ig-pill">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6"><polygon points="5 3 19 12 5 21 5 3" /></svg>
            REEL INSTAGRAM
          </div>
        ) : artikel ? (
          <div className="feed-ig-pill" style={{ background: "rgba(0, 240, 255, 0.9)", color: "#021526", fontWeight: 800 }}>
            <IkonKoran />
            {badge}
          </div>
        ) : (
          <div className="feed-ig-pill"><IkonIg w={11} />AKSI LAPANGAN</div>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.thumbnail}
          alt={item.judul}
          loading="lazy"
          onError={(e) => {
            const img = e.currentTarget;
            if (!img.dataset.fallback) {
              img.dataset.fallback = "1";
              img.src = "/img/soni_formal.webp";
            }
          }}
        />
        {reel && (
          <div className="feed-play-badge">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3" /></svg>
          </div>
        )}
        <div className="feed-hover-overlay">
          <span className="feed-preview-pill">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="5 3 19 12 5 21 5 3" /></svg>
            {hover}
          </span>
        </div>
      </div>
      <div className="feed-body">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px 10px", marginBottom: 4 }}>
          <span className="tag-badge badge-neon">{item.kategori_label}</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-muted)" }}>{item.tanggal}</span>
        </div>
        <h3 className="feed-title">{item.judul}</h3>
        <p className="feed-desc">{item.ringkasan}</p>
        <div style={{ marginTop: "auto", paddingTop: 10, borderTop: "1px solid var(--border-color)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px 12px" }}>
          <span className="feed-handle-badge" title={`Sumber: ${sumber}`}>
            <IkonKoran w={12} />
            {sumber}
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--accent-neon)", fontWeight: 700 }}>{aksi}</span>
        </div>
      </div>
    </article>
  );
}

// ---------------------------------------------------------------------------
// Modal pratinjau + pemutar reel (gaya web sendiri, tanpa embed Instagram)
// ---------------------------------------------------------------------------
const waktu = (s: number) => {
  if (!isFinite(s)) return "00:00";
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

function BeritaModal({ item, onClose }: { item: BeritaItem | null; onClose: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [tab, setTab] = useState<"embed" | "detail">("embed");
  const [main, setMain] = useState(false);
  const [bisu, setBisu] = useState(false);
  const [t, setT] = useState({ cur: 0, dur: 0 });
  const [status, setStatus] = useState("[READY]");

  const open = !!item;
  const reel = item ? isReel(item) : false;
  const video = item ? hasVideo(item) : false;
  const pakaiPlayer = reel; // reel: tampilkan pemutar (video atau sampul + tombol ke sumber)

  const tutup = useCallback(() => {
    videoRef.current?.pause();
    onClose();
  }, [onClose]);

  // Buka modal: kunci gulir halaman, mulai putar video bila ada
  useEffect(() => {
    if (!item) return;
    document.body.style.overflow = "hidden";
    setTab(pakaiPlayer ? "embed" : "detail");
    setT({ cur: 0, dur: 0 });
    setMain(false);
    setStatus(video ? "[LOADING]" : reel ? "[SAMPUL]" : "[READY]");
    const v = videoRef.current;
    if (v && video) {
      v.muted = false;
      v.currentTime = 0;
      v.play()
        .catch(() => {
          // kebijakan autoplay browser: putar tanpa suara dulu
          v.muted = true;
          setBisu(true);
          return v.play();
        })
        .catch(() => setStatus("[PAUSED]"));
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [item, pakaiPlayer, reel, video]);

  // Esc menutup, Spasi play/pause
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") tutup();
      if (e.key === " " && video && videoRef.current && (e.target as HTMLElement)?.tagName !== "BUTTON") {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, video, tutup]);

  function togglePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.muted = false;
      setBisu(false);
      v.play().catch(() => setStatus("[PAUSED]"));
    } else v.pause();
  }

  const sumber = item?.source || (reel ? "Instagram" : "Posko Advokasi");

  return (
    <div className={`berita-modal${open ? " active" : ""}`} aria-hidden={!open} role="dialog" aria-modal="true" aria-label={item?.judul || "Pratinjau berita"}>
      <div className="berita-modal-backdrop" onClick={tutup} />
      <div className={`berita-modal-dialog crosshair-box${pakaiPlayer ? "" : " no-embed"}`}>
        <div className="berita-modal-header">
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span className="tag-badge badge-neon">{item?.kategori_label || "BERITA"}</span>
            <span className="tag-badge" style={{ background: "rgba(0, 240, 255, 0.12)", color: "#00f0ff", borderColor: "rgba(0, 240, 255, 0.4)", fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 700 }}>
              {sumber.toUpperCase()}
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-muted)" }}>{item?.tanggal || "-"}</span>
            {item?.stats && <span className="tag-badge badge-solid" style={{ fontSize: 11, fontFamily: "var(--font-mono)" }}>{item.stats}</span>}
          </div>
          <button className="berita-modal-close-btn" aria-label="Tutup Preview" onClick={tutup}>[✕]</button>
        </div>

        {pakaiPlayer && (
          <div className="bm-modal-tabs">
            <button className={`bm-tab-btn${tab === "embed" ? " active" : ""}`} onClick={() => setTab("embed")}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="5 3 19 12 5 21 5 3" /></svg>
              TONTON DI WEB
            </button>
            <button className={`bm-tab-btn${tab === "detail" ? " active" : ""}`} onClick={() => setTab("detail")}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
              RINGKASAN &amp; NARASI
            </button>
          </div>
        )}

        <div className="berita-modal-body-split">
          {pakaiPlayer && (
            <div className={`bm-pane-embed${tab === "embed" ? " active" : ""}`}>
              <div className="bm-embed-header-bar">
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ color: "var(--accent-neon)", display: "inline-flex" }}><IkonIg w={15} /></span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-primary)", fontWeight: 700 }}>REEL INSTAGRAM RESMI</span>
                </div>
                <a href="https://www.instagram.com/sonidaniswara/" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--accent-neon)", textDecoration: "none", fontWeight: 700 }}>@sonidaniswara →</a>
              </div>

              <div className={`bm-reel-player-container crosshair-box${video ? "" : " no-video-mode"}`}>
                <div className="bm-swiss-reel-spec-bar">
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--accent-neon)", fontWeight: 700 }}>STREAM // 9:16</span>
                  <span id="bm-reel-status-pill" className={main ? "playing" : ""} style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-muted)" }}>{status}</span>
                </div>

                <video
                  ref={videoRef}
                  className="bm-reel-video"
                  playsInline
                  loop
                  preload="none"
                  poster={item?.thumbnail}
                  src={video ? item?.video_url : undefined}
                  onClick={togglePlay}
                  onPlay={() => { setMain(true); setStatus("[PLAYING]"); }}
                  onPause={() => { setMain(false); setStatus("[PAUSED]"); }}
                  onWaiting={() => setStatus("[BUFFERING]")}
                  onPlaying={() => setStatus("[PLAYING]")}
                  onLoadedMetadata={(e) => setT({ cur: 0, dur: e.currentTarget.duration })}
                  onTimeUpdate={(e) => setT({ cur: e.currentTarget.currentTime, dur: e.currentTarget.duration })}
                />

                <button className={`bm-reel-play-btn${main ? " playing" : ""}`} aria-label="Putar / Jeda Video" onClick={togglePlay}>
                  <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3" /></svg>
                </button>

                <div className="bm-reel-top-overlay">
                  <div className="bm-reel-author-badge">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/img/soni_avatar.webp" alt="Soni Daniswara" className="bm-reel-avatar" />
                    <div>
                      <div className="bm-reel-name">
                        sonidaniswara
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="#00ff87"><circle cx="12" cy="12" r="10" /><polyline points="8 12 11 15 16 9" stroke="#000" strokeWidth="2.5" fill="none" /></svg>
                      </div>
                      <span className="bm-reel-audio-tag">♫ Suara Asli • sonidaniswara</span>
                    </div>
                  </div>
                  <button
                    className="bm-reel-sound-btn"
                    aria-label={bisu ? "Nyalakan suara" : "Matikan suara"}
                    onClick={() => {
                      const v = videoRef.current;
                      if (!v) return;
                      v.muted = !v.muted;
                      setBisu(v.muted);
                    }}
                  >
                    {bisu ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><line x1="23" y1="9" x2="17" y2="15" /><line x1="17" y1="9" x2="23" y2="15" /></svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" /></svg>
                    )}
                  </button>
                </div>

                <div className="bm-reel-side-overlay">
                  <div className="bm-reel-side-item">
                    <span className="bm-reel-icon-btn like-btn" aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="#ff4757" stroke="#ff4757" strokeWidth="1.5"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
                    </span>
                    <span className="bm-reel-side-text">{fmt(item?.likes)}</span>
                  </div>
                  <div className="bm-reel-side-item">
                    <span className="bm-reel-icon-btn" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                    </span>
                    <span className="bm-reel-side-text">{fmt(item?.comments)}</span>
                  </div>
                  <a href={item ? igUrl(item) : "#"} target="_blank" rel="noopener noreferrer" className="bm-reel-side-item" aria-label="Buka di Instagram">
                    <span className="bm-reel-icon-btn"><IkonIg w={18} /></span>
                    <span className="bm-reel-side-text">BUKA ↗</span>
                  </a>
                </div>

                <div className="bm-reel-bottom-overlay">
                  <div className="bm-reel-caption-wrap">
                    <span className="bm-reel-caption-name">sonidaniswara</span>
                    <span className="bm-reel-caption-txt">{item?.judul}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--accent-neon)", marginBottom: 2 }}>
                    <span id="bm-reel-timecode">{waktu(t.cur)} // {waktu(t.dur)}</span>
                    {bisu && (
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M19 5a10 10 0 0 1 0 14" /></svg>
                      [KLIK UNTUK SUARA]
                    </span>
                  )}
                  </div>
                  <div
                    id="bm-reel-scrubber"
                    className="bm-reel-scrubber"
                    title="Klik untuk melompat"
                    onClick={(e) => {
                      const v = videoRef.current;
                      if (!v || !v.duration) return;
                      const r = e.currentTarget.getBoundingClientRect();
                      v.currentTime = ((e.clientX - r.left) / r.width) * v.duration;
                    }}
                  >
                    <div className="bm-reel-progress" style={{ width: `${t.dur ? (t.cur / t.dur) * 100 : 0}%` }} />
                  </div>
                </div>

                <div className="bm-reel-novideo" aria-live="polite">
                  <span className="bm-reel-novideo-label">[ VIDEO BELUM TERSEDIA DI WEB ]</span>
                  <a className="bm-reel-novideo-btn" href={item ? igUrl(item) : "#"} target="_blank" rel="noopener noreferrer">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3" /></svg>
                    TONTON VIDEO ASLINYA →
                  </a>
                </div>
              </div>
            </div>
          )}

          <div className={`bm-pane-detail${!pakaiPlayer || tab === "detail" ? " active" : ""}`}>
            <div className="berita-modal-scroll">
              <div className="berita-modal-img-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {item && <img src={item.image_large || item.thumbnail} alt={item.judul} className="berita-modal-img" />}
              </div>
              <div className="berita-modal-content">
                <h3 className="berita-modal-title">{item?.judul || "-"}</h3>
                <div className="berita-modal-meta-row">
                  <div className="berita-modal-meta-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-neon)" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                    <span>{item?.lokasi || "-"}</span>
                  </div>
                  <div className="berita-modal-meta-item">
                    <span style={{ color: "var(--accent-neon)", fontWeight: 700 }}>//</span>
                    <span>SUMBER RESMI: {sumber.toUpperCase()}</span>
                  </div>
                </div>
                <div className="berita-modal-text" style={{ whiteSpace: "pre-line" }}>{item?.narasi_lengkap || item?.ringkasan || "-"}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="berita-modal-footer">
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-muted)" }}>DOKUMENTASI RESMI H. SONI DANISWARA, S.E.</span>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button className="btn-secondary" style={{ padding: "10px 16px", fontSize: 12 }} onClick={tutup}>TUTUP PREVIEW</button>
            {item && (
              <a href={item.media_url || igUrl(item)} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: "10px 18px", fontSize: 12, whiteSpace: "nowrap" }}>
                {item.media_url ? <IkonKoran w={14} /> : <IkonIg w={14} />}
                {item.media_url ? `BACA DI ${sumber.toUpperCase()} →` : "BUKA DI INSTAGRAM →"}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
