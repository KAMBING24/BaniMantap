import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ShieldCheck, Phone, Mail, MapPin, Building, ArrowUpRight } from "lucide-react";

const linksLayanan = [
  { href: "/capaian/cek-pip", label: "Cek Status SK PIP Siswa" },
  { href: "/relawan-bongsor", label: "Ambulans Gratis Bongsor" },
  { href: "/aspirasi", label: "Lapor Aspirasi Warga Ber-Tiket" },
  { href: "/capaian", label: "Buku Ledger Realisasi Capaian" },
  { href: "/profil", label: "Profil & Rekam Jejak Dewan" },
  { href: "/kabar", label: "Warta & Agenda Kerja Parlemen" },
];

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#0F172A] text-white">
      {/* Upper Footer: Strategic Civic Directory */}
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          
          {/* Kolom 1: Profil Lembaga (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-900 border border-amber-400/40 text-xs font-black text-amber-300 shadow-xs">
                BM
              </div>
              <div>
                <span className="block font-serif text-xl font-bold tracking-tight text-white">
                  BANI MANTAP
                </span>
                <span className="block text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                  Baraya Soni Mantap · Dapil 5
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-300 font-normal">
              Wadah resmi pengabdian, advokasi kebijakan publik, dan pelayanan warga bersama <strong>H. Soni Daniswara, S.E.</strong> — Ketua Badan Kehormatan & Anggota Komisi IV DPRD Kota Bandung Fraksi PKB periode 2024–2029.
            </p>

            <div className="pt-2 text-xs text-slate-400 space-y-1.5 border-t border-slate-800">
              <p className="flex items-center gap-2">
                <Building className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Kantor Dewan: Gedung DPRD Kota Bandung, Jl. Sukabumi No. 30</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Rumah Aspirasi: Posko Pelayanan Warga Dapil 5 Kota Bandung</span>
              </p>
            </div>
          </div>

          {/* Kolom 2: Layanan & Advokasi (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400 pb-3 border-b border-slate-800">
              Layanan Konstituen
            </h4>
            <ul className="mt-4 space-y-2.5">
              {linksLayanan.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-xs sm:text-sm text-slate-300 hover:text-white transition-colors flex items-center justify-between group"
                  >
                    <span>{l.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Wilayah Konstituen (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400 pb-3 border-b border-slate-800">
              Dapil 5 Bandung
            </h4>
            <div className="mt-4 space-y-3 text-xs text-slate-300 font-normal">
              <div>
                <p className="font-bold text-white">Kec. Bojongloa Kaler</p>
                <p className="text-[11px] text-slate-400 mt-0.5">5 Kelurahan Konstituen</p>
              </div>
              <div>
                <p className="font-bold text-white">Kec. Astana Anyar</p>
                <p className="text-[11px] text-slate-400 mt-0.5">5 Kelurahan Konstituen</p>
              </div>
              <div>
                <p className="font-bold text-white">Kec. Regol</p>
                <p className="text-[11px] text-slate-400 mt-0.5">6 Kelurahan Konstituen</p>
              </div>
            </div>
          </div>

          {/* Kolom 4: Hotline & Darurat (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400 pb-3 border-b border-slate-800">
              Hotline & Bantuan
            </h4>
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-3">
              <div className="flex items-center gap-2.5 text-emerald-400">
                <Phone className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold uppercase tracking-wide">Ambulans 24 Jam</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Pengantaran pasien darurat wilayah Dapil 5 dan rujukan rumah sakit tanpa biaya sepeser pun.
              </p>
              <a
                href="https://wa.me/6281234567890?text=Halo%20Relawan%20Bongsor%20BANI%20MANTAP,%20saya%20butuh%20layanan%20ambulans%20darurat"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white font-bold py-2 text-xs transition-colors"
              >
                0812-3456-7890 (WhatsApp)
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Protection Bar */}
        <div className="mt-14 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-normal">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Privasi NIK warga dilindungi enkripsi satu arah SHA-256 sesuai standar kerahasiaan data publik.</span>
          </div>
          <div className="text-center sm:text-right">
            © 2026 BANI MANTAP · H. Soni Daniswara, S.E. Hak Cipta Terpelihara.
          </div>
        </div>
      </Container>
    </footer>
  );
}
