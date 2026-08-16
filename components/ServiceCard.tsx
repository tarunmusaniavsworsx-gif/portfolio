export function ServiceCard({
  index,
  name,
  shortDescription,
}: {
  index: string;
  name: string;
  shortDescription: string;
}) {
  return (
    <div className="group grid gap-3 border-t border-border py-10 transition-opacity duration-500 hover:opacity-100 md:grid-cols-12 md:gap-8 md:py-14">
      <span className="eyebrow md:col-span-2">{index}</span>
      <h3 className="font-display text-3xl leading-[1.05] tracking-tight transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:col-span-4 md:text-[2.75rem] md:group-hover:translate-x-2">
        {name}
      </h3>
      <p className="max-w-xl text-sm leading-8 text-muted-foreground md:col-span-6">
        {shortDescription}
      </p>
    </div>
  );
}
