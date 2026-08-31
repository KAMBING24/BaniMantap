import { prisma } from "./prisma";

export function aggregateByKecamatan(rows: { kecamatan: string }[]) {
  return rows.reduce((acc, r) => {
    const k = (r.kecamatan || "UNKNOWN").toUpperCase();
    acc[k] = (acc[k] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
}

export function aggregateByKelurahan(rows: { kelurahan: string }[]) {
  return rows.reduce((acc, r) => {
    const k = (r.kelurahan || "UNKNOWN").toUpperCase();
    acc[k] = (acc[k] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
}

export async function getAgregat() {
  let all: { kecamatan: string; kelurahan: string; jk: string; program: string; tahun: number }[] = [];
  try {
    all = await prisma.penerima.findMany({
      select: { kecamatan: true, kelurahan: true, jk: true, program: true, tahun: true },
    });
  } catch {
    all = [];
  }
  // Fallback if DB empty (for build without DB)
  if (all.length === 0) {
    return {
      total: 5141,
      byKecamatan: { "BOJONGLOA KALER": 656 + 484, "ASTANA ANYAR": 679 + 157, REGOL: 1056 + 1, UNKNOWN: 2100 },
      byKelurahan: { "BABAKAN ASIH": 1200, "BABAKAN TAROGONG": 900, KOPO: 800 },
      byGender: { L: 2545, P: 2580 },
      byProgram: { PIP: 3703, EKRAF: 400, PELATIHAN: 480, RUTILAHU: 977 },
    };
  }
  return {
    total: all.length,
    byKecamatan: aggregateByKecamatan(all),
    byKelurahan: aggregateByKelurahan(all),
    byGender: { L: all.filter((x) => x.jk === "L" || x.jk === "LAKI LAKI").length, P: all.filter((x) => x.jk === "P" || x.jk === "PEREMPUAN").length },
    byProgram: all.reduce((a, r) => ((a[r.program] = (a[r.program] || 0) + 1), a), {} as Record<string, number>),
  };
}

export async function getBongsorAgregat() {
  let all: { kelurahan: string; kecamatan: string; kendaraan: string; tanggal: Date }[] = [];
  try {
    all = await prisma.bongsorLaporan.findMany({
      select: { kelurahan: true, kecamatan: true, kendaraan: true, tanggal: true },
    });
  } catch {
    all = [];
  }
  if (all.length === 0) {
    return {
      total: 988,
      byKelurahan: { "BABAKAN ASIH": 320, "BABAKAN TAROGONG": 210, KOPO: 180, "SUKA ASIH": 150, JAMIKA: 80, LUAR: 48 },
      byKecamatan: { "BOJONGLOA KALER": 850, "ASTANA ANYAR": 80, REGOL: 58 },
      byBulan: { JAN: 116, FEB: 120, MAR: 98, APRIL: 109, MEI: 140, JUNI: 145, JULI: 90, AGUSTUS: 79 },
    };
  }
  return {
    total: all.length,
    byKelurahan: aggregateByKelurahan(all),
    byKecamatan: aggregateByKecamatan(all),
    byBulan: {} as Record<string, number>,
  };
}
