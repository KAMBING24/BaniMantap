import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ShieldCheck, PhoneCall } from "lucide-react";

const links = [
  { href: "/profil", label: "Profil Dewan" },
  { href: "/capaian", label: "Capaian & Data" },
  { href: "/capaian/cek-pip", label: "Cek Status PIP" },
  { href: "/relawan-bongsor", label: "Relawan Bongsor" },
  { href: "/program", label: "Program Kerja" },
  { href: "/aspirasi", label: "Lapor Aspirasi" },
  { href: "/kabar", label: "Warta & Berita" },
];

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-800 text-[10px] font-black text-white">
                BM
              </div>
              <span className="text-sm font-bold tracking-tight text-slate-900">BANI MANTAP</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Baraya Soni Mantap — wadah pengabdian dan advokasi konstituen bersama H. Soni Daniswara, S.E., Ketua Badan Kehormatan & Anggota Komisi IV DPRD Kota Bandung (PKB).
            </p>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Halaman</h4>
            <ul className="mt-3 space-y-2 text-xs">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-slate-500 hover:text-emerald-800 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Dapil 5</h4>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-500">
              <li>Kec. Bojongloa Kaler</li>
              <li>Kec. Astana Anyar</li>
              <li>Kec. Regol</li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Darurat</h4>
            <p className="mt-3 text-[11px] text-slate-400 leading-relaxed">Ambulans gratis 24 jam:</p>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-700"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>0812-3456-7890</span>
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
            <span>NIK penerima terenkripsi SHA-256.</span>
          </div>
          <p>© 2026 BANI MANTAP · H. Soni Daniswara, S.E.</p>
        </div>
      </Container>
    </footer>
  );
}
