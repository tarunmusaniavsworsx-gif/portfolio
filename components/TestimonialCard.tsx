export function TestimonialCard({
  quote,
  name,
  role,
}: {
  quote: string;
  name: string;
  role: string;
}) {
  return (
    <figure className="flex h-full flex-col justify-between border-t border-border pt-8">
      <blockquote className="font-display text-2xl leading-[1.35] md:text-[1.75rem]">
        “{quote}”
      </blockquote>
      <figcaption className="mt-8">
        <p className="text-sm">{name}</p>
        <p className="eyebrow mt-1">{role}</p>
      </figcaption>
    </figure>
  );
}
