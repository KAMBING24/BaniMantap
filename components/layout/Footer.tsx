import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ShieldCheck, PhoneCall, Building, MapPin } from "lucide-react";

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
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          
          {/* Kolom 1: Profil Brand (5 cols) */}
          <div className="lg:col-span-5 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-800 text-[10px] font-black text-white shadow-2xs">
                BM
              </div>
              <span className="font-serif text-base font-bold tracking-tight text-slate-900">
                BANI MANTAP
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm font-normal">
              Baraya Soni Mantap — wadah pengabdian dan advokasi konstituen bersama <strong>H. Soni Daniswara, S.E.</strong>, Ketua Badan Kehormatan & Anggota Komisi IV DPRD Kota Bandung Fraksi PKB periode 2024–2029.
            </p>
            <div className="pt-2 text-xs text-slate-500 space-y-1 font-normal">
              <p className="flex items-center gap-2">
                <Building className="w-3.5 h-3.5 text-emerald-800 shrink-0" />
                <span>Gedung DPRD Kota Bandung, Jl. Sukabumi No. 30</span>
              </p>
            </div>
          </div>

          {/* Kolom 2: Tautan Halaman (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 pb-2 border-b border-stone-100">
              Navigasi Halaman
            </h4>
            <ul className="mt-3 space-y-2 text-xs">
              {links.map((l) => (
                <li key={l.href}>
                  <Link 
                    href={l.href} 
                    className="inline-block py-1 text-slate-600 hover:text-emerald-800 hover:translate-x-0.5 transition-all"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Wilayah Konstituen (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 pb-2 border-b border-stone-100">
              Dapil 5 Bandung
            </h4>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
              <li className="font-medium text-slate-800">Kec. Bojongloa Kaler</li>
              <li className="font-medium text-slate-800">Kec. Astana Anyar</li>
              <li className="font-medium text-slate-800">Kec. Regol</li>
            </ul>
            <p className="mt-3 text-[11px] text-slate-500 font-normal leading-relaxed">
              Mencakup 16 kelurahan resmi konstituen di Kota Bandung.
            </p>
          </div>

          {/* Kolom 4: Darurat Medis (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 pb-2 border-b border-stone-100">
              Layanan Darurat
            </h4>
            <div className="mt-3 space-y-2 text-xs">
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Armada ambulans gratis siaga 24 jam Relawan Bongsor:
              </p>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900 hover:bg-emerald-100 transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span>0812-3456-7890</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 font-normal">
          <div className="flex items-center gap-1.5 text-center sm:text-left">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>Data NIK penerima dienkripsi SHA-256 untuk proteksi privasi warga.</span>
          </div>
          <p className="text-center sm:text-right">© 2026 BANI MANTAP · H. Soni Daniswara, S.E.</p>
        </div>
      </Container>
    </footer>
  );
}
