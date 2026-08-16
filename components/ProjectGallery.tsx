import { Reveal } from "@/components/Reveal";

export function ProjectGallery({ images, title }: { images: string[]; title: string }) {
  return (
    <div className="grid gap-8 md:grid-cols-12 md:gap-10">
      {images.map((src, i) => (
        <Reveal
          key={`${src}-${i}`}
          delay={(i % 2) * 0.08}
          className={i % 3 === 0 ? "md:col-span-12" : "md:col-span-6"}
        >
          <div className="overflow-hidden bg-secondary">
            <img
              src={src}
              alt={`${title} — view ${i + 1}`}
              width={1400}
              height={1000}
              loading="lazy"
              className={`w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04] ${i % 3 === 0 ? "aspect-[4/3] md:aspect-[16/9]" : "aspect-[4/5] md:aspect-[4/3]"}`}
            />
          </div>
        </Reveal>
      ))}
    </div>
  );
}