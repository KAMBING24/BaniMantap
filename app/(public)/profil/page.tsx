import { Timeline } from "@/components/sections/Timeline";
import { Container, PageHeader } from "@/components/layout/Container";

export default function ProfilPage() {
  return (
    <Container className="py-16 lg:py-20">
      <PageHeader
        eyebrow="Profil"
        title="H. Soni Daniswara, S.E."
        description="Anggota DPRD Kota Bandung 2024–2029. Dapil 5: Bojongloa Kaler, Astana Anyar, Regol. 9.362 suara — terbanyak di dapil."
      />
      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-400">Biodata</h2>
          <dl className="mt-5 space-y-4 text-sm">
            {[
              ["Lahir", "Bandung, 21 Januari 1981"],
              ["Pendidikan", "Sarjana Ekonomi (S.E.)"],
              ["Partai", "PKB · nomor urut 2"],
              ["Jabatan", "Komisi IV · Ketua Badan Kehormatan"],
              ["Karier", "Pengusaha online 2014–2022"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-stone-100 pb-4 last:border-0">
                <dt className="text-stone-500">{k}</dt>
                <dd className="text-right font-medium text-zinc-900">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Timeline
          items={[
            { year: "2014–2022", title: "Pengusaha Online Shop", desc: "Soniraflionlineshop BDG — ekonomi kerakyatan & e-commerce" },
            { year: "2019", title: "Relawan Bongsor", desc: "Advokasi kesehatan, bank data by name by address" },
            { year: "2019–sekarang", title: "TESPOIN", desc: "Waketum TESPOIN Indonesia & Pembina Jabar" },
            { year: "2024", title: "Caleg PKB Dapil 5", desc: "9.362 suara — terbanyak Dapil 5" },
            { year: "Sep 2024", title: "Pelantikan DPRD", desc: "Periode 2024–2029" },
            { year: "7 Jan 2025", title: "Audiensi Bongsor", desc: "Aspirasi BPJS, Mobile JKN lansia, puskesmas" },
            { year: "Mei–Juni 2026", title: "Isu strategis", desc: "Infrastruktur sekolah, pernikahan anak, psikologi digital" },
          ]}
        />
      </div>
    </Container>
  );
}
