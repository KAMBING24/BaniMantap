import { CekPIPForm } from "@/components/forms/CekPIPForm";
import { Container, PageHeader } from "@/components/layout/Container";

export default function CekPIPPage() {
  return (
    <Container className="max-w-2xl py-16 lg:py-20">
      <PageHeader
        eyebrow="Cek PIP"
        title="Cek nama di SK"
        description="Masukkan nama sesuai SK. Pencarian via hash — tidak menampilkan NIK orang lain. Maksimal 5 kali per menit."
      />
      <div className="mt-10">
        <CekPIPForm />
      </div>
    </Container>
  );
}
