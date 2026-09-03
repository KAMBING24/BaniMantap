import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ShieldCheck, PhoneCall, ArrowUpRight } from "lucide-react";

const links = [
  { href: "/profil", label: "Profil Dewan" },
  { href: "/capaian", label: "Capaian & Ledger" },
  { href: "/capaian/cek-pip", label: "Cek Status PIP" },
  { href: "/relawan-bongsor", label: "Relawan Bongsor" },
  { href: "/program", label: "Program Kerja" },
  { href: "/aspirasi", label: "Lapor Aspirasi" },
  { href: "/kabar", label: "Warta & Berita" },
];

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white text-slate-800">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          
          {/* Kolom 1: Profil (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-800 text-[10px] font-black text-white">
                BM
              </div>
              <span className="text-sm font-bold tracking-tight text-slate-900">
                BANI MANTAP
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm">
              Baraya Soni Mantap — wadah resmi pelayanan, advokasi kesehatan, dan penyaluran aspirasi konstituen bersama <strong>H. Soni Daniswara, S.E.</strong> (Ketua Badan Kehormatan & Anggota Komisi IV DPRD Kota Bandung Fraksi PKB).
            </p>
            <p className="text-xs text-slate-400">
              Gedung DPRD Kota Bandung, Jl. Sukabumi No. 30
            </p>
          </div>

          {/* Kolom 2: Tautan Halaman (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Navigasi Halaman
            </h4>
            <ul className="mt-3.5 space-y-2 text-xs">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-slate-600 hover:text-emerald-800 transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Dapil 5 (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Wilayah Dapil 5
            </h4>
            <ul className="mt-3.5 space-y-1.5 text-xs text-slate-600">
              <li>Kec. Bojongloa Kaler</li>
              <li>Kec. Astana Anyar</li>
              <li>Kec. Regol</li>
            </ul>
            <p className="mt-3 text-[11px] text-slate-400">
              Mencakup 16 kelurahan resmi konstituen.
            </p>
          </div>

          {/* Kolom 4: Hotline (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Layanan Darurat
            </h4>
            <div className="mt-3.5 space-y-2 text-xs">
              <p className="text-slate-500 text-[11px] leading-snug">
                Ambulans gratis 24 jam Relawan Bongsor:
              </p>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-emerald-800 hover:text-emerald-700"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>0812-3456-7890</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="mt-12 pt-6 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
            <span>Data NIK penerima beasiswa terenkripsi SHA-256 untuk privasi warga.</span>
          </div>
          <p>© 2026 BANI MANTAP · H. Soni Daniswara, S.E.</p>
        </div>
      </Container>
    </footer>
  );
}
