import { Container, PageHeader } from "@/components/layout/Container";

const programs = [
  { title: "PIP", desc: "2.391 (2025) + 1.312 (2026) di tiga kecamatan Dapil 5. Cek via nama / sekolah.", stat: "3.703 penerima" },
  { title: "KIP Kuliah", desc: "Pendampingan mahasiswa UNAS PASIM, UNPAS, dan kampus lain.", stat: "22 penerima" },
  { title: "RUTILAHU", desc: "Bantuan rumah tidak layak huni. Data reses & pokir.", stat: "977 usulan" },
  { title: "Pelatihan & Ekraf", desc: "Padat karya, kuliner hias kue Grand Pasundan, pastry level 2.", stat: "400+ peserta" },
  { title: "Kesehatan Bongsor", desc: "Pendampingan BPJS, Mobile JKN lansia, puskesmas Babakan Tarogong.", stat: "Ribuan terdampingi" },
];

export default function ProgramPage() {
  return (
    <Container className="py-16 lg:py-20">
      <PageHeader
        eyebrow="Program"
        title="Yang dikerjakan di Dapil 5"
        description="Bantuan pendidikan, rumah, pelatihan, dan kesehatan — dengan data, bukan slogan."
      />
      <div className="mt-12 divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white">
        {programs.map((p) => (
          <div key={p.title} className="flex flex-col gap-2 p-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
            <div className="max-w-xl">
              <h2 className="font-semibold text-zinc-900">{p.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-stone-600">{p.desc}</p>
            </div>
            <div className="shrink-0 text-sm font-semibold text-emerald-700">{p.stat}</div>
          </div>
        ))}
      </div>
    </Container>
  );
}
