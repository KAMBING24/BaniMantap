import fs from "fs";
import path from "path";
import { describe, test, expect } from "vitest";
import { kenaliKelurahan, sorotanWilayah, type DataCapaian } from "@/lib/capaian";
import { PIN, titikLabel, tataLabel, kotakPin, type Kotak } from "@/components/n8n/peta/dapil-map";

describe("kenaliKelurahan (nama dari Excel sering salah ketik)", () => {
  test.each([
    ["Babaka Nasih", "Babakan Asih", "boler"],
    ["Babkan Asih", "Babakan Asih", "boler"],
    ["Sukaaish", "Suka Asih", "boler"],
    ["SUKA ASIH", "Suka Asih", "boler"],
    ["Pelindung Hewan", "Pelindung Hewan", "astar"],
    ["Pasirluyu", "Pasirluyu", "regol"],
  ])("%s -> %s", (raw, kel, kode) => {
    expect(kenaliKelurahan(raw)).toEqual({ kelurahan: kel, kode });
  });

  test.each(["Sukahaji", "Babakan Ciparay", "Cibuntu", "Situsaeur", "", null])("luar Dapil 5 ditolak: %s", (raw) => {
    expect(kenaliKelurahan(raw)).toBeNull();
  });
});

describe("panel peta memakai angka yang sama dengan kartu", () => {
  const d = {
    sumber: "database",
    pip: { sd: { acc: 1, usulan: 1, total: 2 }, smp: { acc: 0, usulan: 3, total: 3 }, sma: { acc: 5, usulan: 0, total: 5 }, total: { acc: 6, usulan: 4, total: 10 } },
    rutilahu: { total: 3, perKelurahan: [{ nama: "Kopo", n: 3 }], terealisasi: 1, berjalan: 1, akanBerjalan: 1 },
    kip: { total: 1, perKelurahan: [{ nama: "Pelindung Hewan", n: 1 }] },
    pelatihan: { total: 7, bidang: [{ nama: "Barista", n: 7 }] },
    padatKarya: { total: 2, perWilayah: [{ nama: "Kopo", n: 2 }] },
    disabilitas: { total: 0, perKelurahan: [] },
    bongsor: { total: 9, bulanan: [], lainnya: [], rataRata: 0, tertinggi: { nama: "-", n: 0 }, perTahun: [] },
    periode: { pip: "2025–2026", kip: "2025–2026", program: "2026", bongsor: "2025–2026", semua: "2025–2026" },
    perKecamatan: {
      boler: { pelatihan: 5, padatKarya: 2, kip: 0, rutilahu: 3, disabilitas: 0 },
      astar: { pelatihan: 2, padatKarya: 0, kip: 1, rutilahu: 0, disabilitas: 0 },
      regol: { pelatihan: 0, padatKarya: 0, kip: 0, rutilahu: 0, disabilitas: 0 },
    },
  } satisfies DataCapaian;

  test("ringkasan seluruh dapil = total kartu", () => {
    const s = sorotanWilayah(d);
    expect(s.all.map((x) => x.value)).toEqual(["10 siswa", "3 unit", "9 kasus", "9 orang"]);
    expect(s.boler.find((x) => x.label === "Bedah rumah")?.detail).toBe("Kopo (3)");
    expect(s.astar.find((x) => x.label === "Usulan KIP Kuliah")?.value).toBe("1 mahasiswa");
  });

  test("wilayah tanpa data tidak diberi angka karangan", () => {
    expect(sorotanWilayah(d).regol).toEqual([expect.objectContaining({ value: "Belum dipilah" })]);
  });
});

describe("peta dapil", () => {
  const geo = JSON.parse(fs.readFileSync(path.join(process.cwd(), "public/geo/dapil5_boundaries.json"), "utf8"));
  const dalam = ([x, y]: number[], ring: number[][]) => {
    let c = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i];
      const [xj, yj] = ring[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  };
  const cincin = (g: { type: string; coordinates: number[][][] | number[][][][] }) =>
    (g.type === "Polygon" ? [g.coordinates[0]] : (g.coordinates as number[][][][]).map((p) => p[0])) as number[][][];

  test.each(["boler", "astar", "regol"])("label %s berada di dalam batas kecamatannya", (k) => {
    const p = titikLabel(geo[k]);
    expect(cincin(geo[k]).some((r) => dalam(p, r))).toBe(true);
  });

  test("label tertata: di dalam batasnya, tidak menimpa pin Posko maupun label lain", () => {
    const nama = { boler: "Bojongloa Kaler", astar: "Astana Anyar", regol: "Regol" } as const;
    const pos = tataLabel(geo, nama);
    const kotak = (k: keyof typeof nama): Kotak => [...pos[k], (50 + nama[k].length * 8) / 3500, 26 / 3500];
    const tumpang = (a: Kotak, b: Kotak) => Math.abs(a[0] - b[0]) < (a[2] + b[2]) / 2 && Math.abs(a[1] - b[1]) < (a[3] + b[3]) / 2;
    const posko = PIN.filter((p) => p.grup === "posko").map((p) => kotakPin(p.lng, p.lat));
    const kode = Object.keys(nama) as (keyof typeof nama)[];
    for (const k of kode) {
      expect(cincin(geo[k]).some((r) => dalam(pos[k], r))).toBe(true);
      for (const p of posko) expect(tumpang(kotak(k), p)).toBe(false);
      for (const l of kode) if (l !== k) expect(tumpang(kotak(k), kotak(l))).toBe(false);
    }
  });

  test("pin hanya pakai grup yang punya legenda & tidak ada titik jauh di luar kota", () => {
    for (const p of PIN) {
      expect(["posko", "faskes", "kantor"]).toContain(p.grup);
      expect(p.lat).toBeGreaterThan(-6.97);
      expect(p.lat).toBeLessThan(-6.91);
    }
  });

  test("tidak ada lagi data suara/angka capaian tertulis mati di peta", () => {
    const src = fs.readFileSync(path.join(process.cwd(), "components/n8n/peta/dapil-map.ts"), "utf8");
    expect(src).not.toMatch(/Suara Sah|\d+ unit rutilahu/i);
  });
});

describe("halaman capaian", () => {
  const src = fs.readFileSync(path.join(process.cwd(), "app/(public)/capaian/page.tsx"), "utf8");
  const peta = fs.readFileSync(path.join(process.cwd(), "components/n8n/peta/dapil-map.ts"), "utf8");

  test("tidak memuat nama/alamat penerima bantuan disabilitas", () => {
    for (const s of ["Tatang", "Dede Tuti", "Dedeh", "Gg. H. Saidin", "RT 0"]) expect(src).not.toContain(s);
  });

  test("tidak ada angka capaian tertulis mati di peta", () => {
    expect(peta).not.toMatch(/\d[\d.]*\+? (Siswa|Pekerja|Mahasiswa|Penerima Manfaat)/);
  });

  test("fraksi ditulis PKB", () => {
    expect(src).not.toMatch(/Fraksi PKS/);
  });
});

test("label jenjang PIP sesuai data (tidak ada madrasah/Kemenag di data PIP)", () => {
  const page = fs.readFileSync(path.join(process.cwd(), "app/(public)/capaian/page.tsx"), "utf8");
  expect(page).not.toMatch(/SD \/ MI|SMP \/ MTS/i);
  expect(page).toContain('{ label: "SMA / SMK / SLB", s: pip.sma }');
});
