import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
export default function ProgramPage() {
  const programs = [
    { title: "PIP (Program Indonesia Pintar)", desc: "2.391 (2025) + 1.312 (2026) — SD/SMP/SMA/SMK di Bojongloa Kaler, Astana Anyar, Regol. Cek via NISN/Nama.", stat: "3.703 penerima" },
    { title: "KIP Kuliah", desc: "22 mahasiswa (UNAS PASIM, UNPAS) — pendampingan pendaftaran, cek via kampus.", stat: "22 penerima" },
    { title: "RUTILAHU", desc: "Rumah Tidak Layak Huni — bantuan 20jt, mandor, toko bahan bangunan. Data RESES & Pokir.", stat: "977 usulan" },
    { title: "Pelatihan Disnaker & Ekraf", desc: "Padat Karya, Kuliner Hias Kue (Hotel Grand Pasundan 27-28 Apr 2026), Pastry Level 2.", stat: "400+ peserta" },
    { title: "Kesehatan & Bongsor", desc: "Pendampingan kesehatan, advokasi BPJS, Mobile JKN lansia, puskesmas Babakan Tarogong.", stat: "Ribuan terdampingi" },
  ];
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <h1 className="text-3xl font-bold">Program H. Soni Daniswara</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {programs.map((p) => (
          <Card key={p.title}><CardHeader><CardTitle>{p.title}</CardTitle></CardHeader><CardContent><p className="text-sm text-stone-600">{p.desc}</p><div className="mt-3 text-xs font-semibold text-emerald-700">{p.stat}</div></CardContent></Card>
        ))}
      </div>
    </div>
  );
}
