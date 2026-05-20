export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow ? <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-softly-coral">{eyebrow}</p> : null}
        <h1 className="text-4xl font-bold tracking-tight text-softly-text md:text-5xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-6 text-softly-muted">{description}</p>
      </div>
      {action}
    </div>
  );
}
