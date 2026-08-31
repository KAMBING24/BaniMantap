import { Container, PageHeader } from "@/components/layout/Container";

export default function GiatPage() {
  return (
    <Container className="py-16 lg:py-20">
      <PageHeader
        eyebrow="Relawan Bongsor"
        title="Giat umum 2026"
        description="988 kejadian: penjemputan, ambulan, berita kehilangan. Ringkasan publik — detail sensitif dienkripsi."
      />
      <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-6 text-sm leading-relaxed text-stone-600">
        Data giat tampil di dashboard admin setelah upload laporan pendampingan. Warga melihat ringkasan, bukan identitas pasien.
      </div>
    </Container>
  );
}
