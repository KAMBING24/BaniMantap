import { Timeline } from "@/components/sections/Timeline";
export default function ProfilPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <h1 className="text-3xl font-bold text-zinc-900">Profil H. Soni Daniswara, S.E.</h1>
      <p className="mt-2 text-stone-600">Anggota DPRD Kota Bandung 2024–2029 • Dapil 5 Bojongloa Kaler, Astana Anyar, Regol • 9.362 suara terbanyak</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="font-semibold text-zinc-900">Biodata</h2>
          <ul className="mt-3 space-y-2 text-sm text-stone-600">
            <li><b>Lahir:</b> Bandung, 21 Jan 1981 (45 th per 2026)</li>
            <li><b>Pendidikan:</b> Sarjana Ekonomi (S.E.)</li>
            <li><b>Partai:</b> PKB • No urut 2</li>
            <li><b>Jabatan:</b> Komisi IV (Pendidikan, Kesehatan, Kesos, Pemberdayaan Perempuan & Anak) + Ketua Badan Kehormatan</li>
            <li><b>Karier:</b> Owner Soniraflionlineshop BDG 2014–2022 (8 th) — ekonomi kerakyatan & digital</li>
          </ul>
        </div>
        <Timeline
          items={[
            { year: "2014–2022", title: "Pengusaha Online Shop", desc: "Soniraflionlineshop BDG — paham ekonomi kerakyatan & e-commerce" },
            { year: "2019", title: "Relawan Bongsor", desc: "Bojongloa Kaler Sosial Respon — advokasi kesehatan, bank data by name by address" },
            { year: "2019–Sekarang", title: "TESPOIN", desc: "Waketum TESPOIN Indonesia & Pembina Jabar — sertifikasi teknisi HP" },
            { year: "2024", title: "Caleg PKB Dapil 5", desc: "9.362 suara — terbanyak Dapil 5, gabungan Bongsor+SOG+TESPOIN" },
            { year: "Sep 2024", title: "Pelantikan DPRD", desc: "Dilantik periode 2024–2029" },
            { year: "7 Jan 2025", title: "Audiensi Bongsor", desc: "Terima aspirasi BPJS, Mobile JKN lansia, puskesmas di Ruang Paripurna" },
            { year: "Mei–Juni 2026", title: "Isu Strategis", desc: "Infrastruktur pendidikan (80 sekolah swasta), pernikahan anak, psikologi anak digital" },
          ]}
        />
      </div>
    </div>
  );
}
