import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
export default function KabarPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <h1 className="text-3xl font-bold">Kabar & Agenda</h1>
      <div className="mt-6 space-y-4">
        <Card><CardHeader><CardTitle>Audiensi Bongsor — 7 Jan 2025</CardTitle></CardHeader><CardContent className="text-sm text-stone-600">Ruang Paripurna DPRD — kendala BPJS, Mobile JKN, puskesmas. Dihadiri Dr. Dery Jamaludin Basari (Staf Ahli DPR RI PKB).</CardContent></Card>
        <Card><CardHeader><CardTitle>Sorotan Puskesmas Babakan Tarogong — Okt 2024</CardTitle></CardHeader><CardContent className="text-sm text-stone-600">Kondisi kurang layak, monitoring kualitas layanan primer.</CardContent></Card>
        <Card><CardHeader><CardTitle>Infrastruktur Pendidikan — Mei 2026</CardTitle></CardHeader><CardContent className="text-sm text-stone-600">SD 1000+ siswa lahan bermasalah, dorong tunda kebijakan baru ke 2027, kerjasama 80 sekolah swasta.</CardContent></Card>
      </div>
    </div>
  );
}
