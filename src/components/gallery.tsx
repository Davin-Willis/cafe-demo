import { PhotoPlaceholder } from "@/components/photo-placeholder";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { gallery } from "@/lib/content";

export function Gallery() {
  return (
    <Section id="gallery" eyebrow="The room" title="Worth lingering in.">
      <div className="grid grid-cols-2 gap-4">
        {gallery.map((photo, i) => (
          <Reveal key={photo.label} delay={(i % 2) * 0.06}>
            <PhotoPlaceholder label={photo.label} aspect="aspect-square" />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
