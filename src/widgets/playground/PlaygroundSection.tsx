type PlaygroundSectionProps = {
  title: string;
  children: React.ReactNode;
};

export function PlaygroundSection({ title, children }: PlaygroundSectionProps) {
  return (
    <section className="border-border-tetiary flex flex-col gap-4 rounded-lg border p-6">
      <h2 className="text-title-3 font-semibold">{title}</h2>
      {children}
    </section>
  );
}
