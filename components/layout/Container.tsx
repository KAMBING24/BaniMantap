import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="max-w-3xl">
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-800">
          {eyebrow}
        </p>
      )}
      <h1 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-slate-900 leading-[1.2]">
        {title}
      </h1>
      <div className="mt-3 h-0.5 w-12 bg-amber-600/80" />
      {description && (
        <p className="mt-3 text-base leading-relaxed text-slate-600 font-normal">{description}</p>
      )}
    </header>
  );
}

export function Section({
  children,
  className,
  dark,
}: {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <section className={cn(dark ? "bg-slate-950 text-white" : "bg-slate-50", className)}>
      <Container className="py-16 lg:py-20">{children}</Container>
    </section>
  );
}
