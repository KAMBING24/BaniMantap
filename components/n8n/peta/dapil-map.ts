// Peta Dapil 5 (MapLibre). Hanya mengurus kanvas peta: batas kecamatan, label, dan pin.
// Panel rincian & tombol wilayah dirender React (PetaDapil.tsx) supaya angka tetap tampil
// walau peta gagal dimuat (WebGL mati, tile diblokir, dll).

/* eslint-disable @typescript-eslint/no-explicit-any */
type MapLibre = any;

export type KodeWilayah = "boler" | "astar" | "regol";
export type PilihanWilayah = KodeWilayah | "all";
export type GrupPin = "posko" | "faskes" | "kantor";

type Pin = { grup: GrupPin; lat: number; lng: number; jenis: string; wilayah: string; nama: string; keterangan: string };

// Koordinat dicocokkan dengan Google Maps (14 Nov 2026). Faskes di luar garis dapil
// sengaja dipertahankan bila jadi tujuan rujukan warga.
export const PIN: Pin[] = [
  { grup: "posko", lat: -6.936795, lng: 107.5901802, jenis: "Posko Utama", wilayah: "Bojongloa Kaler", nama: "Posko BANI MANTAP", keterangan: "Pusat koordinasi pendampingan warga, ambulans gratis 24 jam, dan penerimaan aspirasi Dapil 5." },

  { grup: "faskes", lat: -6.9434392, lng: 107.5916348, jenis: "Rumah Sakit Daerah", wilayah: "Rujukan", nama: "RSUD Bandung Kiwari", keterangan: "Jl. Raya Kopo. Rumah sakit milik Pemkot Bandung, rujukan utama ambulans Bongsor." },
  { grup: "faskes", lat: -6.9349582, lng: 107.5965099, jenis: "Rumah Sakit", wilayah: "Rujukan", nama: "RS Immanuel Bandung", keterangan: "Jl. Kopo. Rujukan IGD dan kontrol rawat jalan warga Bojongloa Kaler." },
  { grup: "faskes", lat: -6.9564527, lng: 107.6125686, jenis: "Rumah Sakit", wilayah: "Regol", nama: "RS Bhayangkara Sartika Asih", keterangan: "Jl. Moh. Toha, Kel. Ciseureuh. IGD 24 jam dan rawat inap." },
  { grup: "faskes", lat: -6.9335792, lng: 107.6231599, jenis: "Rumah Sakit", wilayah: "Rujukan", nama: "RS Muhammadiyah Bandung", keterangan: "Jl. K.H. Ahmad Dahlan, perbatasan Regol–Lengkong." },
  { grup: "faskes", lat: -6.935317, lng: 107.5938203, jenis: "Puskesmas", wilayah: "Bojongloa Kaler", nama: "Puskesmas Babakan Tarogong", keterangan: "UPT Puskesmas Babakan Tarogong." },
  { grup: "faskes", lat: -6.9232702, lng: 107.587036, jenis: "Puskesmas", wilayah: "Bojongloa Kaler", nama: "Puskesmas Sukapakir", keterangan: "UPTD Puskesmas Sukapakir, Kel. Jamika." },
  { grup: "faskes", lat: -6.9384751, lng: 107.5884984, jenis: "Puskesmas", wilayah: "Bojongloa Kaler", nama: "Puskesmas Cetarip", keterangan: "Komplek Cetarip, Kel. Kopo." },
  { grup: "faskes", lat: -6.9465275, lng: 107.5894404, jenis: "Puskesmas", wilayah: "Perbatasan Kopo", nama: "Puskesmas Kopo", keterangan: "Jl. Raya Kopo, melayani warga Kel. Kopo." },
  { grup: "faskes", lat: -6.9228116, lng: 107.5930608, jenis: "Puskesmas", wilayah: "Astana Anyar", nama: "Puskesmas Pagarsih", keterangan: "Jl. Pagarsih, Kel. Cibadak." },
  { grup: "faskes", lat: -6.9395163, lng: 107.6049866, jenis: "Puskesmas", wilayah: "Astana Anyar", nama: "Puskesmas Pelindung Hewan", keterangan: "Kel. Pelindung Hewan." },
  { grup: "faskes", lat: -6.927447, lng: 107.60871, jenis: "Puskesmas", wilayah: "Regol", nama: "Puskesmas Pasundan", keterangan: "UPT Puskesmas Pasundan, Kel. Balonggede." },
  { grup: "faskes", lat: -6.9372806, lng: 107.6091766, jenis: "Puskesmas", wilayah: "Regol", nama: "Puskesmas Moh. Ramdhan", keterangan: "Jl. Moh. Ramdhan, Kel. Ciseureuh." },
  { grup: "faskes", lat: -6.9512079, lng: 107.6206673, jenis: "Puskesmas", wilayah: "Regol", nama: "Puskesmas Pasirluyu", keterangan: "Kel. Pasirluyu." },

  { grup: "kantor", lat: -6.938737, lng: 107.5936631, jenis: "Kantor Kecamatan", wilayah: "Bojongloa Kaler", nama: "Kantor Kecamatan Bojongloa Kaler", keterangan: "Jl. K.H. Wahid Hasyim (Kopo)." },
  { grup: "kantor", lat: -6.9318029, lng: 107.5998211, jenis: "Kantor Kecamatan", wilayah: "Astana Anyar", nama: "Kantor Kecamatan Astana Anyar", keterangan: "Kel. Panjunan." },
  { grup: "kantor", lat: -6.9460238, lng: 107.6117643, jenis: "Kantor Kecamatan", wilayah: "Regol", nama: "Kantor Kecamatan Regol", keterangan: "Kecamatan Regol." },
];

const IKON: Record<GrupPin, string> = {
  posko: '<path d="M3 10.5 12 3l9 7.5V21H3z"/><path d="M9 21v-6h6v6"/>',
  faskes: '<path d="M12 5v14M5 12h14"/>',
  kantor: '<path d="M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10l10-6 10 6z"/>',
};
const svg = (g: GrupPin, s = 14) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IKON[g]}</svg>`;

const esc = (v: unknown) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

type Ring = [number, number][];
type Geom = { type: "Polygon"; coordinates: Ring[] } | { type: "MultiPolygon"; coordinates: Ring[][] };
const ringsOf = (g: Geom): Ring[] => (g.type === "Polygon" ? [g.coordinates[0]] : g.coordinates.map((p) => p[0]));

function bbox(rings: Ring[]): [[number, number], [number, number]] {
  const pts = rings.flat();
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  return [[Math.min(...xs), Math.min(...ys)], [Math.max(...xs), Math.max(...ys)]];
}

function dalam([x, y]: [number, number], ring: Ring) {
  let c = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

function jarakTepi([x, y]: [number, number], ring: Ring) {
  let m = Infinity;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [ax, ay] = ring[j];
    const [bx, by] = ring[i];
    const dx = bx - ax, dy = by - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    m = Math.min(m, Math.hypot(x - ax - t * dx, y - ay - t * dy));
  }
  return m;
}

/** Titik label: titik di dalam poligon yang paling jauh dari tepi (label tidak keluar batas wilayah). */
export function titikLabel(g: Geom): [number, number] {
  const ring = ringsOf(g).sort((a, b) => b.length - a.length)[0];
  const [[x0, y0], [x1, y1]] = bbox([ring]);
  let best: [number, number] = [(x0 + x1) / 2, (y0 + y1) / 2];
  let skor = -1;
  const N = 40;
  for (let i = 1; i < N; i++)
    for (let j = 1; j < N; j++) {
      const p: [number, number] = [x0 + ((x1 - x0) * i) / N, y0 + ((y1 - y0) * j) / N];
      if (!dalam(p, ring)) continue;
      const d = jarakTepi(p, ring);
      if (d > skor) [best, skor] = [p, d];
    }
  return best;
}

const TILE = {
  gelap: ["World_Dark_Gray_Base", "World_Dark_Gray_Reference"],
  terang: ["World_Light_Gray_Base", "World_Light_Gray_Reference"],
};
const tileUrl = (n: string) => `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/${n}/MapServer/tile/{z}/{y}/{x}`;

function gaya(terang: boolean) {
  const [base, ref] = terang ? TILE.terang : TILE.gelap;
  return {
    version: 8,
    sources: {
      base: { type: "raster", tiles: [tileUrl(base)], tileSize: 256, maxzoom: 16, attribution: "&copy; Esri &mdash; OpenStreetMap" },
      ref: { type: "raster", tiles: [tileUrl(ref)], tileSize: 256, maxzoom: 16 },
    },
    layers: [
      { id: "base", type: "raster", source: "base" },
      { id: "ref", type: "raster", source: "ref", paint: { "raster-opacity": 0.85 } },
    ],
  };
}

export type PetaHandle = {
  pilih: (k: PilihanWilayah) => void;
  tampilkanGrup: (g: GrupPin, tampil: boolean) => void;
  hapus: () => void;
};

export function buatPeta(
  maplibregl: MapLibre,
  wadah: HTMLElement,
  opsi: { nama: Record<KodeWilayah, string>; onPilih: (k: PilihanWilayah) => void; onSiap: (ok: boolean) => void },
): PetaHandle {
  const terang = () => document.documentElement.getAttribute("data-theme") === "light";
  const kecil = () => wadah.clientWidth < 520;

  const map = new maplibregl.Map({
    container: wadah,
    style: gaya(terang()),
    center: [107.6025, -6.937],
    zoom: 13,
    minZoom: 11.5,
    maxZoom: 17,
    pitch: 0,
    dragRotate: false,
    pitchWithRotate: false,
    // Satu jari / scroll biasa tetap menggulir halaman; peta digeser dengan dua jari / Ctrl+scroll
    cooperativeGestures: true,
    attributionControl: false,
  });
  map.touchZoomRotate.disableRotation();
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
  map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");

  let terpilih: PilihanWilayah = "all";
  let geo: Record<KodeWilayah, Geom> | null = null;
  let semuaBatas: [[number, number], [number, number]] | null = null;
  const label: { kode: KodeWilayah; el: HTMLElement; m: any }[] = [];
  const pin: { grup: GrupPin; m: any }[] = [];
  const pinTersembunyi = new Set<GrupPin>();

  const padding = () => (kecil() ? 24 : 48);
  function bingkai(k: PilihanWilayah, animasi = true) {
    if (!geo) return;
    const b = k === "all" ? semuaBatas : bbox(ringsOf(geo[k]));
    if (b) map.fitBounds(b, { padding: padding(), duration: animasi ? 900 : 0, maxZoom: 15.5 });
  }

  function pasangLapisan() {
    if (!geo || map.getSource("dapil")) return;
    map.addSource("dapil", {
      type: "geojson",
      data: {
        type: "FeatureCollection",
        features: (Object.keys(geo) as KodeWilayah[]).map((k) => ({ type: "Feature", properties: { region: k }, geometry: geo![k] })),
      },
    });
    map.addLayer({ id: "dapil-fill", type: "fill", source: "dapil", paint: { "fill-color": "#059669", "fill-opacity": 0.14 } });
    map.addLayer({ id: "dapil-line", type: "line", source: "dapil", paint: { "line-color": "#10b981", "line-width": 2, "line-opacity": 0.95 } });
    warnai();
  }

  function warnai() {
    if (!map.getLayer("dapil-fill")) return;
    const ini = ["==", ["get", "region"], terpilih];
    map.setPaintProperty("dapil-fill", "fill-opacity", terpilih === "all" ? 0.14 : ["case", ini, 0.3, 0.04]);
    map.setPaintProperty("dapil-line", "line-width", terpilih === "all" ? 2 : ["case", ini, 3.5, 1.2]);
    map.setPaintProperty("dapil-line", "line-opacity", terpilih === "all" ? 0.95 : ["case", ini, 1, 0.45]);
  }

  function pilih(k: PilihanWilayah, animasi = true) {
    terpilih = k;
    warnai();
    for (const l of label) {
      const b = l.el.firstElementChild as HTMLElement;
      b.classList.toggle("active-selected", l.kode === k);
      b.classList.toggle("dimmed", k !== "all" && l.kode !== k);
    }
    bingkai(k, animasi);
  }

  function pasangLabel() {
    if (!geo) return;
    for (const kode of Object.keys(geo) as KodeWilayah[]) {
      const el = document.createElement("div");
      el.className = "mapcn-polygon-label-wrap";
      el.innerHTML = `<button type="button" class="mapcn-polygon-label-badge" aria-label="Pilih Kecamatan ${esc(opsi.nama[kode])}"><span class="district-pin-dot"></span><span>${esc(opsi.nama[kode])}</span></button>`;
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        opsi.onPilih(kode);
      });
      const m = new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat(titikLabel(geo[kode])).addTo(map);
      // MapLibre memberi pembungkus tabindex & aria-label "Map marker"; fokus cukup di tombol di dalamnya
      el.removeAttribute("tabindex");
      el.removeAttribute("aria-label");
      label.push({ kode, el, m });
    }
  }

  function pasangPin() {
    for (const p of PIN) {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "mapcn-pin-wrapper";
      el.innerHTML = `<div class="mapcn-pin-teardrop ${p.grup}-teardrop"><div class="mapcn-pin-head">${svg(p.grup)}</div><div class="mapcn-pin-tip"></div></div>`;
      const popup = new maplibregl.Popup({ offset: [0, -34], closeButton: true, className: "mapcn-3d-popup", maxWidth: "280px" }).setHTML(
        `<div class="map-popup-inner"><div class="map-popup-header-row"><span class="map-popup-type-badge">${svg(p.grup, 12)} ${esc(p.jenis)}</span><span class="map-popup-tag">${esc(p.wilayah)}</span></div><div class="map-popup-title">${esc(p.nama)}</div><div class="map-popup-desc">${esc(p.keterangan)}</div><a class="map-popup-link" href="https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}" target="_blank" rel="noopener noreferrer">Buka rute di Google Maps &rarr;</a></div>`,
      );
      const m = new maplibregl.Marker({ element: el, anchor: "bottom" }).setLngLat([p.lng, p.lat]).setPopup(popup).addTo(map);
      el.setAttribute("aria-label", `${p.jenis}: ${p.nama}`);
      el.removeAttribute("tabindex");
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        m.togglePopup();
      });
      pin.push({ grup: p.grup, m });
    }
  }

  // Ganti tema terang/gelap -> cukup tukar URL tile (lapisan batas & marker tetap)
  let temaTerang = terang();
  const pengamat = new MutationObserver(() => {
    if (terang() === temaTerang) return;
    temaTerang = terang();
    const [base, ref] = temaTerang ? TILE.terang : TILE.gelap;
    map.getSource("base")?.setTiles([tileUrl(base)]);
    map.getSource("ref")?.setTiles([tileUrl(ref)]);
  });
  pengamat.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  map.on("click", "dapil-fill", (e: any) => {
    if ((e.originalEvent?.target as HTMLElement | undefined)?.closest?.(".maplibregl-marker")) return;
    const k = e.features?.[0]?.properties?.region as KodeWilayah | undefined;
    if (k) opsi.onPilih(k);
  });
  map.on("click", (e: any) => {
    if (!map.getLayer("dapil-fill")) return;
    // Klik pada pin/label ditangani marker itu sendiri (popup), bukan reset wilayah
    if ((e.originalEvent?.target as HTMLElement | undefined)?.closest?.(".maplibregl-marker")) return;
    if (map.queryRenderedFeatures(e.point, { layers: ["dapil-fill"] }).length === 0) opsi.onPilih("all");
  });
  map.on("mouseenter", "dapil-fill", () => (map.getCanvas().style.cursor = "pointer"));
  map.on("mouseleave", "dapil-fill", () => (map.getCanvas().style.cursor = ""));

  const ro = new ResizeObserver(() => bingkai(terpilih, false));

  map.on("load", async () => {
    try {
      const r = await fetch("/geo/dapil5_boundaries.json");
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const d = await r.json();
      geo = { boler: d.boler, astar: d.astar, regol: d.regol };
      semuaBatas = bbox((Object.values(geo) as Geom[]).flatMap(ringsOf));
      map.setMaxBounds([
        [semuaBatas[0][0] - 0.05, semuaBatas[0][1] - 0.04],
        [semuaBatas[1][0] + 0.05, semuaBatas[1][1] + 0.04],
      ]);
      pasangLapisan();
      pasangLabel();
      pasangPin();
      for (const g of pinTersembunyi) tampilkanGrup(g, false);
      pilih(terpilih, false);
      ro.observe(wadah);
      opsi.onSiap(true);
    } catch (e) {
      console.warn("[peta] batas wilayah gagal dimuat", e);
      opsi.onSiap(false);
    }
  });
  map.on("error", (e: any) => {
    if (!map.loaded() && !geo) console.warn("[peta]", e?.error || e);
  });

  function tampilkanGrup(g: GrupPin, tampil: boolean) {
    if (tampil) pinTersembunyi.delete(g);
    else pinTersembunyi.add(g);
    for (const p of pin) {
      if (p.grup !== g) continue;
      if (!tampil && p.m.getPopup()?.isOpen()) p.m.togglePopup();
      p.m.getElement().style.display = tampil ? "" : "none";
    }
  }

  return {
    pilih: (k) => pilih(k),
    tampilkanGrup,
    hapus: () => {
      pengamat.disconnect();
      ro.disconnect();
      try {
        map.remove();
      } catch {
        /* abaikan */
      }
    },
  };
}
