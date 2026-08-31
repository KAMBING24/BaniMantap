import { Container, PageHeader } from "@/components/layout/Container";

const items = [
  { date: "7 Jan 2025", title: "Audiensi Bongsor", desc: "Ruang Paripurna DPRD — BPJS, Mobile JKN, puskesmas. Hadir Dr. Dery Jamaludin Basari." },
  { date: "Okt 2024", title: "Puskesmas Babakan Tarogong", desc: "Sorotan kondisi kurang layak. Monitoring layanan kesehatan primer." },
  { date: "Mei 2026", title: "Infrastruktur pendidikan", desc: "SD 1.000+ siswa, lahan bermasalah. Usul tunda kebijakan baru ke 2027, kerja sama 80 sekolah swasta." },
];

export default function KabarPage() {
  return (
    <Container className="py-16 lg:py-20">
      <PageHeader eyebrow="Kabar" title="Agenda & pernyataan" description="Reses, audiensi, dan isu yang dibawa ke ranah dewan." />
      <ol className="mt-12 space-y-0 divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white">
        {items.map((it) => (
          <li key={it.title} className="p-6 sm:flex sm:gap-8">
            <time className="shrink-0 text-xs font-semibold uppercase tracking-wider text-emerald-700 sm:w-28">
              {it.date}
            </time>
            <div>
              <h2 className="font-semibold text-zinc-900">{it.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-stone-600">{it.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </Container>
  );
}
