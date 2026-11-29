import fs from "fs";
import { describe, test, expect } from "vitest";
import { getBerita, normalisasiPath, parseTanggal } from "@/lib/berita";
import { filterBerita } from "@/components/n8n/BeritaArsip";

const baca = (p: string) => fs.readFileSync(p, "utf8");

// Halaman publik desain N8N (menggantikan tes kontrak desain lama)
describe("halaman publik desain N8N", () => {
  test.each([
    ["app/(public)/page.tsx", ["KartuKegiatan", "KpiCounters", "getBerita"]],
    ["app/(public)/profil/page.tsx", ["H. Soni Daniswara, S.E."]],
    ["app/(public)/capaian/page.tsx", ["PetaDapil", "FilterProgram", "KECAMATAN"]],
    ["components/n8n/peta/PetaDapil.tsx", ["real-dapil-map", "buatPeta", "sorotan[wilayah]"]],
    ["app/(public)/cek-nik/page.tsx", ["CekNikForm"]],
    ["app/(public)/berita/page.tsx", ["BeritaArsip", "BeritaProvider"]],
    ["app/(public)/aspirasi/page.tsx", ["AspirasiForm", "CekStatusAspirasi"]],
  ])("%s memuat komponen inti", (file, isi) => {
    const code = baca(file);
    for (const s of isi) expect(code).toContain(s);
  });

  test("tidak ada lagi tautan ke web statis lama / data penerima publik", () => {
    for (const f of ["app/(public)/page.tsx", "app/(public)/capaian/page.tsx", "components/n8n/CekNikForm.tsx"]) {
      const code = baca(f);
      expect(code).not.toMatch(/assets\/img\//);
      expect(code).not.toMatch(/pip_sd\.json|pip_sma_smk\.json/);
    }
  });

  test("cek NIK memanggil API server, bukan file data", () => {
    expect(baca("components/n8n/CekNikForm.tsx")).toContain("/api/cek-nik");
  });

  test("form aspirasi mengirim ke API & tidak memakai WhatsApp", () => {
    const code = baca("components/n8n/AspirasiForm.tsx");
    expect(code).toContain("/api/aspirasi");
    expect(code).not.toContain("wa.me");
  });
});

describe("data berita", () => {
  test("parseTanggal format Indonesia", () => {
    const d = parseTanggal("13 November 2026"); // tanggal lokal (bukan UTC)
    expect([d.getFullYear(), d.getMonth(), d.getDate()]).toEqual([2026, 10, 13]);
    expect(parseTanggal("rusak").getTime()).toBe(0);
  });

  test("normalisasiPath ke path publik Next.js", () => {
    expect(normalisasiPath("assets/img/soni_formal.webp")).toBe("/media/assets/img/soni_formal.webp");
    expect(normalisasiPath("img/og_share.jpg")).toBe("/img/og_share.jpg");
    expect(normalisasiPath("media/X/0.mp4")).toBe("/media/X/0.mp4");
    expect(normalisasiPath("https://a.com/b.jpg")).toBe("https://a.com/b.jpg");
  });

  test("getBerita: hanya 2026+, urut terbaru", async () => {
    const b = await getBerita();
    expect(b.length).toBeGreaterThan(0);
    for (const x of b) expect(parseTanggal(x.tanggal).getFullYear()).toBeGreaterThanOrEqual(2026);
    for (let i = 1; i < b.length; i++) expect(parseTanggal(b[i - 1].tanggal).getTime()).toBeGreaterThanOrEqual(parseTanggal(b[i].tanggal).getTime());
  });

  test("filter Liputan Media = bukan Instagram (dulu selalu kosong)", async () => {
    const b = await getBerita();
    const media = filterBerita(b, "berita_media");
    expect(media.length).toBeGreaterThan(0);
    expect(media.every((x) => x.type !== "reel" && !x.shortcode)).toBe(true);
    expect(filterBerita(b, "all")).toHaveLength(b.length);
  });
});

describe("UX seluler", () => {
  const nav = baca("components/n8n/NavBar.tsx");
  const css = baca("app/(public)/n8n.css");

  test("dock bawah memuat keenam menu & berada di luar header (backdrop-filter header mengunci position:fixed)", () => {
    expect(nav).toContain('className="mobile-bottom-dock"');
    for (const href of ['"/"', '"/profil"', '"/capaian"', '"/cek-nik"', '"/berita"', '"/aspirasi"']) expect(nav).toContain(`href: ${href}`);
    expect(nav.indexOf("</header>")).toBeLessThan(nav.indexOf('className="mobile-bottom-dock"'));
  });

  test("input seluler 16px (cegah zoom otomatis iOS) & ruang untuk tab bar", () => {
    const hp = css.slice(css.indexOf("MOBILE-FIRST UX"));
    expect(hp).toMatch(/textarea\s*\{\s*font-size:\s*16px/);
    expect(hp).toMatch(/body\s*\{\s*padding-bottom:\s*calc\(76px \+ env\(safe-area-inset-bottom\)\)/);
  });
});

describe("UX seluler admin", () => {
  test("menu admin: strip geser di HP, sidebar hanya ≥768px", () => {
    const layout = baca("app/(admin)/admin/layout.tsx");
    const menu = baca("components/admin/MenuAdmin.tsx");
    expect(layout).toContain('<MenuAdmin bentuk="strip" />');
    expect(layout).not.toMatch(/className="w-56/);
    expect(menu).toMatch(/hidden w-56[^"]*md:block/);
  });

  test.each(["app/(admin)/admin/aspirasi/page.tsx", "app/(admin)/admin/berita/page.tsx"])("%s: kartu di HP, tabel di layar lebar", (f) => {
    const code = baca(f);
    expect(code).toContain('className="space-y-2 md:hidden"');
    expect(code).toContain("hidden overflow-x-auto rounded-xl border bg-white md:block");
  });

  test("kolom isian admin 16px di HP (cegah zoom iOS)", () => {
    expect(baca("app/globals.css")).toMatch(/max-width: 639px[\s\S]*:root select,[\s\S]*font-size: 16px/);
  });
});

describe("form aspirasi di HP", () => {
  const form = baca("components/n8n/AspirasiForm.tsx");
  test("kecamatan & kategori memakai tombol pilihan (radio), bukan dropdown bawaan", () => {
    expect(form).not.toContain("<select");
    expect(form).toMatch(/<Pilihan nama="kecamatan"[^>]*opsi=\{KECAMATAN_ASPIRASI\}/);
    expect(form).toMatch(/<Pilihan nama="kategori"[^>]*opsi=\{KATEGORI_ASPIRASI\}/);
    expect(form).toContain('type="radio" name={nama}');
    expect(form).toContain("defaultChecked={i === 0}");
  });
});

describe("animasi gulir", () => {
  const css = baca("app/(public)/n8n.css");
  const komp = baca("components/n8n/AnimasiGulir.tsx");

  test("terpasang di layout publik & berulang dua arah", () => {
    expect(baca("app/(public)/layout.tsx")).toContain("<AnimasiGulir />");
    expect(komp).toContain("classList.remove(TAMPIL)"); // keluar lagi saat lewat layar
    expect(komp).toMatch(/dataset\.gulir = r\.top < 0 \? "atas" : "bawah"/);
  });

  test("ringan & aman: hanya opacity/translate, hormati reduced-motion, tanpa JS konten tetap tampil", () => {
    const blok = css.slice(css.indexOf("ANIMASI GULIR"));
    expect(blok).toContain("@media (prefers-reduced-motion: no-preference)");
    expect(blok).toMatch(/\.gulir-aktif \.gulir \{[^}]*opacity: 0;[^}]*translate:/);
    expect(blok).toContain(".gulir-aktif .gulir.gulir-tampil { opacity: 1; translate: none; }");
    expect(komp).toContain('prefers-reduced-motion: reduce');
    expect(komp).toContain('html.classList.add("gulir-aktif")'); // kelas penyembunyi hanya dipasang oleh JS
  });

  test("angka KPI dihitung ulang setiap masuk layar", () => {
    const kpi = baca("components/n8n/KpiCounters.tsx");
    expect(kpi).not.toContain("io.unobserve");
    expect(kpi).toContain("terlihat.delete(el)");
  });
});

describe("beranda gaya hangat (pilot)", () => {
  const hero = baca("components/beranda/HeroSapaan.tsx");
  const kontak = baca("lib/kontak-posko.ts");

  test("hero menonjolkan sosok & perjalanan sejak 2019 (fakta dari Profil)", () => {
    expect(baca("app/(public)/page.tsx")).toContain("<HeroSapaan />");
    expect(hero).toContain("H. Soni Daniswara, S.E.");
    expect(hero).toMatch(/sejak <strong>2019<\/strong>[\s\S]*Relawan Bongsor/);
    expect(baca("app/(public)/profil/page.tsx")).toMatch(/2019 · Lahirnya Relawan Bongsor/);
  });

  test("kutipan DRAF tidak tampil di produksi sebelum disetujui", () => {
    expect(hero).toContain("disetujui: false");
    expect(hero).toContain('KUTIPAN.disetujui || process.env.NODE_ENV !== "production"');
  });

  test("tidak ada nomor kontak karangan: kolom yang belum diisi bernilai null", () => {
    for (const k of ["whatsapp", "ambulans", "alamat", "jamLayanan"]) expect(kontak).toMatch(new RegExp(`${k}: null as string \| null`));
  });

  test("tema bawaan terang + animasi lingkaran ganti tema", () => {
    expect(baca("app/layout.tsx")).toContain('data-theme="light"');
    expect(baca("components/n8n/NavBar.tsx")).toContain("startViewTransition");
    expect(baca("app/(public)/hangat.css")).toContain("::view-transition-new(root)");
  });
});

describe("beranda: tanpa emoji, tanpa sisa Swiss, tanpa kegiatan dobel", () => {
  const files = ["app/(public)/page.tsx", "components/beranda/HeroSapaan.tsx", "components/beranda/StripWarga.tsx"];
  test.each(files)("%s tanpa emoji & tanpa komponen Swiss (tag-badge/crosshair/kpi-card)", (f) => {
    const code = baca(f);
    expect(code).not.toMatch(/\p{Extended_Pictographic}/u);
    expect(code).not.toMatch(/tag-badge|crosshair-box|kpi-card|font-mono/);
  });

  test("strip foto warga tidak memakai data berita (berita sudah tampil di 'Kabar dari lapangan')", () => {
    const strip = baca("components/beranda/StripWarga.tsx");
    expect(strip).not.toContain("BeritaItem");
    expect(baca("app/(public)/page.tsx")).toContain("<StripWarga />");
  });

  test("navbar memakai dock mengambang ala web statis", () => {
    const nav = baca("components/n8n/NavBar.tsx");
    expect(nav).toContain('className="dock-tab-label"');
    expect(baca("app/(public)/hangat.css")).toMatch(/\.mobile-bottom-dock \.nav-tab-btn\.active \.dock-tab-label \{ max-width: 110px/);
  });
});

test("kartu kegiatan beranda adaptif: 4 data → PC 3, tablet 4 (2×2), HP 2", () => {
  expect(baca("app/(public)/page.tsx")).toContain("const terbaru = semua.slice(0, 4);");
  const css = baca("app/(public)/hangat.css");
  expect(css).toContain(".b-kartu-grid > :nth-child(n + 4) { display: none; }");
  expect(css).toMatch(/max-width: 1024px\)[\s\S]*\.b-kartu-grid > :nth-child\(n \+ 5\) \{ display: none; \}/);
  expect(css).toMatch(/max-width: 640px\)[\s\S]*\.b-kartu-grid > :nth-child\(n \+ 3\) \{ display: none; \}/);
});

describe("semua halaman publik ikut gaya Beranda (tanpa sisa gaya Swiss)", () => {
  const halaman = [
    "app/(public)/profil/page.tsx",
    "app/(public)/capaian/page.tsx",
    "app/(public)/cek-nik/page.tsx",
    "app/(public)/berita/page.tsx",
    "app/(public)/aspirasi/page.tsx",
    "components/n8n/CekNikForm.tsx",
    "components/n8n/BeritaArsip.tsx",
  ];
  test.each(halaman)("%s: tanpa crosshair, tanpa jargon [KAPITAL] / '//' di teks", (f) => {
    const code = baca(f);
    expect(code).not.toContain("crosshair-box");
    expect(code).not.toMatch(/>\s*\[[A-Z][A-Z0-9 &/·-]{3,}\]\s*</); // mis. [ARSIP PENGAWASAN DEWAN]
    expect(code).not.toMatch(/>[^<{]*\s\/\/\s[^<{]*</); // mis. "DOKUMENTASI AKSI // BERITA"
  });

  test("token Swiss dipetakan ke token hangat hanya di area konten (navbar tetap gaya statis)", () => {
    const css = baca("app/(public)/hangat.css");
    const blok = css.slice(css.indexOf("SEMUA HALAMAN IKUT GAYA BERANDA"));
    expect(blok).toContain("--font-display: var(--h-font);");
    expect(blok).toContain("--accent-neon: var(--h-hijau);");
    expect(css).toContain("content: none;"); // tanda + di sudut kartu dihilangkan
  });

  test("halaman Berita memakai kartu kegiatan yang sama dengan Beranda", () => {
    expect(baca("components/n8n/BeritaArsip.tsx")).toContain("<KartuKegiatan");
  });
});
