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

// Ukuran kira-kira dalam derajat pada zoom terkecil yang dipakai (≈ layar HP, 1° ≈ 3.500 px)
const PX = 1 / 3500;
const PIN_LEBAR = 34 * PX;
const PIN_TINGGI = 52 * PX;
const LABEL_TINGGI = 26 * PX;
const lebarLabel = (nama: string) => (50 + nama.length * 8) * PX;

/** Kotak [pusat-x, pusat-y, lebar, tinggi] dalam derajat. */
export type Kotak = [number, number, number, number];
/** Pin berdiri di atas titiknya, jadi kotaknya memanjang ke utara dari koordinat pin. */
export const kotakPin = (lng: number, lat: number): Kotak => [lng, lat + PIN_TINGGI / 2, PIN_LEBAR, PIN_TINGGI];

const tumpang = (a: Kotak, b: Kotak) =>
  Math.abs(a[0] - b[0]) < (a[2] + b[2]) / 2 && Math.abs(a[1] - b[1]) < (a[3] + b[3]) / 2;

/**
 * Titik label: titik di dalam poligon yang paling jauh dari tepi (label tidak keluar batas wilayah).
 * Bila diberi `hindari` (kotak pin / label lain), posisi yang menimpanya dihindari selama masih ada pilihan lain.
 */
export function titikLabel(g: Geom, hindari: Kotak[] = [], lebar = lebarLabel("x".repeat(13))): [number, number] {
  const tinggi = LABEL_TINGGI;
  const ring = ringsOf(g).sort((a, b) => b.length - a.length)[0];
  const [[x0, y0], [x1, y1]] = bbox([ring]);
  let best: [number, number] = [(x0 + x1) / 2, (y0 + y1) / 2];
  let skor = -Infinity;
  const N = 60;
  for (let i = 1; i < N; i++)
    for (let j = 1; j < N; j++) {
      const p: [number, number] = [x0 + ((x1 - x0) * i) / N, y0 + ((y1 - y0) * j) / N];
      if (!dalam(p, ring)) continue;
      const ini: Kotak = [p[0], p[1], lebar, tinggi];
      const tumpuk = hindari.reduce((n, k) => n + (tumpang(ini, k) ? 1 : 0), 0);
      // Tiap kotak yang tertimpa mengalahkan jarak-ke-tepi mana pun (selisih skala 1)
      const d = jarakTepi(p, ring) - tumpuk;
      if (d > skor) [best, skor] = [p, d];
    }
  return best;
}

const TILE = {
  gelap: ["World_Dark_Gray_Base", "World_Dark_Gray_Reference"],
  terang: ["World_Light_Gray_Base", "World_Light_Gray_Reference"],
};
const tileUrl = (n: string) => `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/${n}/MapServer/tile/{z}/{y}/{x}`;

// Warna peta mengikuti token situs (--accent-neon, --bg-primary) untuk tiap tema
const WARNA = {
  gelap: { neon: "#00ff87", latar: "#0a0b0e", masker: 0.62, base: { "raster-brightness-max": 0.62, "raster-contrast": 0.12 }, ref: 0.55 },
  terang: { neon: "#059669", latar: "#f8fafc", masker: 0.5, base: { "raster-brightness-max": 1, "raster-contrast": 0 }, ref: 0.7 },
};

function gaya(terang: boolean) {
  const [base, ref] = terang ? TILE.terang : TILE.gelap;
  const w = terang ? WARNA.terang : WARNA.gelap;
  return {
    version: 8,
    sources: {
      base: { type: "raster", tiles: [tileUrl(base)], tileSize: 256, maxzoom: 16, attribution: "&copy; Esri &mdash; OpenStreetMap" },
      ref: { type: "raster", tiles: [tileUrl(ref)], tileSize: 256, maxzoom: 16 },
    },
    layers: [
      { id: "base", type: "raster", source: "base", paint: { "raster-saturation": -1, ...w.base } },
      { id: "ref", type: "raster", source: "ref", paint: { "raster-opacity": w.ref } },
    ],
  };
}

const LOKAL = {
  "NavigationControl.ZoomIn": "Perbesar",
  "NavigationControl.ZoomOut": "Perkecil",
  "CooperativeGesturesHandler.WindowsHelpText": "Tekan Ctrl + scroll untuk zoom peta",
  "CooperativeGesturesHandler.MacHelpText": "Tekan ⌘ + scroll untuk zoom peta",
  "CooperativeGesturesHandler.MobileHelpText": "Geser peta dengan dua jari",
};

/**
 * Posisi label ketiga kecamatan: tidak menimpa pin Posko (pin terbesar) maupun label lain.
 * Pin kecil boleh tertimpa label. Kecamatan tersempit ditata lebih dulu karena pilihannya paling sedikit.
 */
export function tataLabel(geo: Record<KodeWilayah, Geom>, nama: Record<KodeWilayah, string>) {
  const hindari: Kotak[] = PIN.filter((p) => p.grup === "posko").map((p) => kotakPin(p.lng, p.lat));
  const hasil = {} as Record<KodeWilayah, [number, number]>;
  for (const k of ["boler", "astar", "regol"] as KodeWilayah[]) {
    const lebar = lebarLabel(nama[k]);
    hasil[k] = titikLabel(geo[k], hindari, lebar);
    hindari.push([...hasil[k], lebar, LABEL_TINGGI]);
  }
  return hasil;
}
const INDEKS: Record<KodeWilayah, string> = { boler: "01", astar: "02", regol: "03" };

/** Koordinat dalam format 6.9370°S 107.6025°E */
const fmtKoord = (lng: number, lat: number) => `${Math.abs(lat).toFixed(4)}°${lat < 0 ? "S" : "N"} ${lng.toFixed(4)}°E`;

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
    locale: LOKAL,
  });
  map.touchZoomRotate.disableRotation();
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
  map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");
  map.addControl(new maplibregl.ScaleControl({ maxWidth: 90, unit: "metric" }), "bottom-right");

  // HUD pojok kiri atas: nama dapil + koordinat pusat peta (gaya data teknis situs)
  let tulisHudOrbit = ""; // nama pin yang sedang diorbit (kosong = mode biasa)
  const hud = document.createElement("div");
  hud.className = "maplibregl-ctrl mapcn-hud";
  hud.setAttribute("aria-hidden", "true");
  const tulisHud = () => {
    const c = map.getCenter();
    const baris2 = tulisHudOrbit
      ? `<span class="hud-orbit">&#9673; ORBIT · ${esc(tulisHudOrbit)}</span>`
      : `<span>${fmtKoord(c.lng, c.lat)} · Z${map.getZoom().toFixed(1)}</span>`;
    hud.innerHTML = `<b>DAPIL 5</b> · KOTA BANDUNG${baris2}`;
  };
  tulisHud();
  map.addControl({ onAdd: () => hud, onRemove: () => hud.remove() }, "top-left");
  map.on("moveend", tulisHud);

  let terpilih: PilihanWilayah = "all";
  let geo: Record<KodeWilayah, Geom> | null = null;
  let semuaBatas: [[number, number], [number, number]] | null = null;
  const label: { kode: KodeWilayah; el: HTMLElement; m: any }[] = [];
  const pin: { grup: GrupPin; m: any }[] = [];
  const pinTersembunyi = new Set<GrupPin>();

  // Ruang untuk HUD (atas), legenda/skala (bawah), dan label kecamatan yang lebar (kiri-kanan)
  const padding = () => (kecil() ? { top: 64, bottom: 28, left: 64, right: 48 } : { top: 72, bottom: 64, left: 64, right: 64 });
  const TANPA_PADDING = { top: 0, bottom: 0, left: 0, right: 0 };
  const hematGerak = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

  /** Kembali ke tampilan datar seluruh wilayah terpilih (zoom out dari mode fokus pin). */
  function bingkai(k: PilihanWilayah, animasi = true) {
    if (!geo) return;
    hentikanOrbit();
    const b = k === "all" ? semuaBatas : bbox(ringsOf(geo[k]));
    if (!b) return;
    const tujuan = { ...kameraDatar(b), bearing: 0, pitch: 0, padding: TANPA_PADDING };
    if (!animasi || hematGerak()) map.jumpTo(tujuan);
    else map.easeTo({ ...tujuan, duration: 1200, easing: (t: number) => 1 - Math.pow(1 - t, 3) });
  }

  /**
   * Pusat & zoom agar kotak `b` pas di layar dalam tampilan DATAR (pitch 0, bearing 0).
   * Dihitung sendiri (Web Mercator, tile 512) karena cameraForBounds memakai kamera saat ini,
   * yang masih miring/berpadding sesudah mode orbit, sehingga hasilnya terlalu jauh.
   */
  function kameraDatar(b: [[number, number], [number, number]]) {
    const pad = padding();
    const merc = (lat: number) => 0.5 - Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) / (2 * Math.PI);
    const [[x0, y0], [x1, y1]] = b;
    const lebar = ((x1 - x0) / 360) * 512;
    const tinggi = (merc(y0) - merc(y1)) * 512;
    const ruangX = Math.max(1, wadah.clientWidth - pad.left - pad.right);
    const ruangY = Math.max(1, wadah.clientHeight - pad.top - pad.bottom);
    const zoom = Math.min(15.5, Math.log2(Math.min(ruangX / lebar, ruangY / tinggi)));
    // Pusat kotak digeser setengah selisih padding supaya ruang HUD/legenda tetap kosong
    const skala = 512 * Math.pow(2, zoom);
    const mx = (x0 + x1) / 2 / 360 + 0.5 + (pad.right - pad.left) / 2 / skala;
    const my = (merc(y0) + merc(y1)) / 2 + (pad.bottom - pad.top) / 2 / skala;
    const lat = (360 / Math.PI) * Math.atan(Math.exp((0.5 - my) * 2 * Math.PI)) - 90;
    return { center: [(mx - 0.5) * 360, lat] as [number, number], zoom };
  }

  // --- Mode fokus pin: terbang mendekat, miring 3D, lalu kamera mengorbit pin ---
  let pinAktif: Pin | null = null;
  let orbit = 0;
  let giliran = 0;

  function hentikanOrbit() {
    if (orbit) cancelAnimationFrame(orbit);
    orbit = 0;
    tulisHudOrbit = "";
  }

  function mulaiOrbit(p: Pin) {
    hentikanOrbit();
    tulisHudOrbit = p.nama;
    tulisHud();
    if (hematGerak()) return;
    let lalu = performance.now();
    const langkah = (t: number) => {
      // ±7°/detik; dibatasi supaya tidak melompat bila tab sempat tidak aktif
      map.setBearing(map.getBearing() + Math.min(t - lalu, 50) * 0.007);
      lalu = t;
      orbit = requestAnimationFrame(langkah);
    };
    orbit = requestAnimationFrame(langkah);
  }

  function fokusPin(p: Pin) {
    pinAktif = p;
    hentikanOrbit();
    const g = ++giliran;
    // Padding atas menggeser "pusat" kamera ke bawah: pin agak di bawah, popup muat di atasnya,
    // dan orbit tetap berputar tepat di titik pin.
    const atas = Math.round(wadah.clientHeight * (kecil() ? 0.5 : 0.36));
    map.flyTo({
      center: [p.lng, p.lat],
      zoom: kecil() ? 15.6 : 16.2,
      pitch: 58,
      bearing: map.getBearing() - 35,
      padding: { ...TANPA_PADDING, top: atas },
      speed: 0.9,
      curve: 1.5,
      essential: true,
      // Jangan kirim `duration: undefined` — MapLibre menimpa nilai bawaannya dan kamera jadi NaN
      ...(hematGerak() ? { duration: 0 } : {}),
    });
    map.once("moveend", () => {
      if (g === giliran && pinAktif === p) mulaiOrbit(p);
    });
  }

  function lepasPin(p: Pin) {
    if (pinAktif !== p) return;
    pinAktif = null;
    const g = ++giliran;
    // Tunda sebentar: bila yang terjadi adalah pindah ke pin lain, jangan zoom out dulu
    setTimeout(() => {
      if (g === giliran && !pinAktif) {
        bingkai(terpilih);
        tulisHud();
      }
    }, 0);
  }

  // Geser / zoom manual menghentikan orbit (kamera diserahkan ke pengguna)
  map.on("dragstart", hentikanOrbit);
  map.on("zoomstart", (e: any) => e.originalEvent && hentikanOrbit());

  function pasangLapisan() {
    if (!geo || map.getSource("dapil")) return;
    // Lubang masker harus berlawanan arah putar dengan cincin luar (MapLibre memilah cincin dari arah putarnya)
    const luas = (r: Ring) => r.reduce((s, [x, y], i) => { const [x2, y2] = r[(i + 1) % r.length]; return s + (x * y2 - x2 * y); }, 0);
    const cincinDapil = (Object.values(geo) as Geom[]).flatMap(ringsOf).map((r) => (luas(r) > 0 ? [...r].reverse() : r));
    map.addSource("dapil", {
      type: "geojson",
      data: {
        type: "FeatureCollection",
        features: (Object.keys(geo) as KodeWilayah[]).map((k) => ({ type: "Feature", properties: { region: k }, geometry: geo![k] })),
      },
    });
    // Masker: area di luar Dapil 5 diredupkan supaya wilayah dapil menonjol
    map.addSource("luar", {
      type: "geojson",
      data: {
        type: "Feature",
        properties: {},
        geometry: { type: "Polygon", coordinates: [[[106.5, -8], [108.7, -8], [108.7, -5.9], [106.5, -5.9], [106.5, -8]], ...cincinDapil] },
      },
    });
    map.addLayer({ id: "luar-mask", type: "fill", source: "luar", paint: { "fill-color": "#000", "fill-opacity": 0.6 } });
    map.addLayer({ id: "dapil-fill", type: "fill", source: "dapil", paint: { "fill-color": "#000", "fill-opacity": 0.08 } });
    map.addLayer({ id: "dapil-glow", type: "line", source: "dapil", layout: { "line-join": "round" }, paint: { "line-color": "#000", "line-width": 10, "line-blur": 8, "line-opacity": 0.3 } });
    map.addLayer({ id: "dapil-line", type: "line", source: "dapil", layout: { "line-join": "round" }, paint: { "line-color": "#000", "line-width": 1.6, "line-opacity": 0.95 } });
    warnaiTema();
    warnai();
  }

  function warnaiTema() {
    const w = terang() ? WARNA.terang : WARNA.gelap;
    if (map.getLayer("base")) for (const [k, v] of Object.entries(w.base)) map.setPaintProperty("base", k, v);
    if (map.getLayer("ref")) map.setPaintProperty("ref", "raster-opacity", w.ref);
    if (!map.getLayer("dapil-fill")) return;
    map.setPaintProperty("luar-mask", "fill-color", w.latar);
    map.setPaintProperty("luar-mask", "fill-opacity", w.masker);
    for (const id of ["dapil-fill"]) map.setPaintProperty(id, "fill-color", w.neon);
    for (const id of ["dapil-glow", "dapil-line"]) map.setPaintProperty(id, "line-color", w.neon);
  }

  function warnai() {
    if (!map.getLayer("dapil-fill")) return;
    const ini = ["==", ["get", "region"], terpilih];
    const semua = terpilih === "all";
    map.setPaintProperty("dapil-fill", "fill-opacity", semua ? 0.08 : ["case", ini, 0.18, 0.02]);
    map.setPaintProperty("dapil-glow", "line-opacity", semua ? 0.3 : ["case", ini, 0.55, 0]);
    map.setPaintProperty("dapil-line", "line-width", semua ? 1.6 : ["case", ini, 3, 1]);
    map.setPaintProperty("dapil-line", "line-opacity", semua ? 0.95 : ["case", ini, 1, 0.4]);
  }

  function pilih(k: PilihanWilayah, animasi = true) {
    terpilih = k;
    // Pilih wilayah = keluar dari mode fokus pin (tutup popup tanpa memicu zoom out ganda)
    if (pinAktif) {
      pinAktif = null;
      giliran++;
      for (const x of pin) if (x.m.getPopup()?.isOpen()) x.m.togglePopup();
    }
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
    const posisi = tataLabel(geo, opsi.nama);
    for (const kode of Object.keys(geo) as KodeWilayah[]) {
      const el = document.createElement("div");
      el.className = "mapcn-polygon-label-wrap";
      el.innerHTML = `<button type="button" class="mapcn-polygon-label-badge" aria-label="Pilih Kecamatan ${esc(opsi.nama[kode])}"><span class="lbl-idx" aria-hidden="true">${INDEKS[kode]}</span><span class="lbl-nama">${esc(opsi.nama[kode])}</span></button>`;
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        opsi.onPilih(kode);
      });
      const m = new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat(posisi[kode]).addTo(map);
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
      const posko = p.grup === "posko";
      el.innerHTML = `<div class="mapcn-pin ${p.grup}"><div class="mapcn-pin-head">${svg(p.grup, posko ? 16 : 13)}</div><div class="mapcn-pin-stem"></div><div class="mapcn-pin-foot"></div></div>`;
      // Jarak popup per arah: jangan menimpa pin saat popup terbuka ke bawah/samping
      const t = posko ? 50 : 40;
      const geser = {
        bottom: [0, -t], "bottom-left": [0, -t], "bottom-right": [0, -t],
        top: [0, 6], "top-left": [0, 6], "top-right": [0, 6],
        left: [18, -t / 2], right: [-18, -t / 2], center: [0, 0],
      };
      const popup = new maplibregl.Popup({ offset: geser, closeButton: true, className: `mapcn-3d-popup popup-${p.grup}`, maxWidth: "280px" }).setHTML(
        `<div class="map-popup-inner"><div class="map-popup-header-row"><span class="map-popup-type-badge">${svg(p.grup, 11)} ${esc(p.jenis)}</span><span class="map-popup-tag">${esc(p.wilayah)}</span></div><div class="map-popup-title">${esc(p.nama)}</div><div class="map-popup-desc">${esc(p.keterangan)}</div><a class="map-popup-link" href="https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}" target="_blank" rel="noopener noreferrer"><span>Rute Google Maps</span><span aria-hidden="true">&nearr;</span></a></div>`,
      );
      popup.on("open", () => {
        el.classList.add("open");
        // Hanya satu popup sekaligus (klik pin tidak sampai ke peta, jadi closeOnClick tidak jalan)
        for (const x of pin) if (x.m !== m && x.m.getPopup()?.isOpen()) x.m.togglePopup();
        fokusPin(p);
      });
      popup.on("close", () => {
        el.classList.remove("open");
        lepasPin(p);
      });
      const m = new maplibregl.Marker({ element: el, anchor: "bottom" }).setLngLat([p.lng, p.lat]).setPopup(popup).addTo(map);
      el.setAttribute("aria-label", `${p.jenis}: ${p.nama}`);
      el.removeAttribute("tabindex");
      // Posko selalu tampil di atas pin lain & label
      if (posko) el.style.zIndex = "4";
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
    warnaiTema();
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

  // Ukuran wadah berubah: bingkai ulang, kecuali sedang fokus ke pin (jangan rusak orbit)
  const ro = new ResizeObserver(() => !pinAktif && bingkai(terpilih, false));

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
      hentikanOrbit();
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
