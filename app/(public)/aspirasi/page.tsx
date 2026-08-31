import { AspirasiForm } from "@/components/forms/AspirasiForm";
import { Container, PageHeader } from "@/components/layout/Container";

export default function AspirasiPage() {
  return (
    <Container className="max-w-2xl py-16 lg:py-20">
      <PageHeader
        eyebrow="Aspirasi"
        title="Lapor ke H. Soni"
        description="Kesehatan, pendidikan, RUTILAHU, atau umum. Dapat tracking ID. Status: Masuk → Diproses → Diteruskan ke dinas → Selesai."
      />
      <div className="mt-10">
        <AspirasiForm />
      </div>
    </Container>
  );
}
