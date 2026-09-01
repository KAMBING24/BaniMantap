import Link from "next/link";
import { Container } from "@/components/layout/Container";

const links = [
  { href: "/profil", label: "Profil" },
  { href: "/capaian", label: "Capaian" },
  { href: "/capaian/cek-pip", label: "Cek PIP" },
  { href: "/relawan-bongsor", label: "Relawan Bongsor" },
  { href: "/program", label: "Program" },
  { href: "/aspirasi", label: "Aspirasi" },
  { href: "/kabar", label: "Kabar" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container className="py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="text-sm font-bold tracking-tight text-slate-900">BANI MANTAP</div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              Baraya Soni Mantap — jembatan warga Dapil 5 ke H. Soni Daniswara, S.E. Komisi IV & Ketua Badan Kehormatan DPRD Kota Bandung.
            </p>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Halaman</div>
            <ul className="mt-3 space-y-2">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-slate-600 hover:text-emerald-700 cursor-pointer">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Dapil 5</div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Bojongloa Kaler
              <br />
              Astana Anyar
              <br />
              Regol
            </p>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              5.141+ penerima terverifikasi by SK. Data pribadi dienkripsi — publik hanya agregat.
            </p>
          </div>
        </div>
        <div className="mt-10 border-t border-slate-100 pt-6 text-xs text-slate-400">
          © 2026 BANI MANTAP · Baraya Soni Mantap
        </div>
      </Container>
    </footer>
  );
}
