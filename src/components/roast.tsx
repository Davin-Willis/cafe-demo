import { PhotoPlaceholder } from "@/components/photo-placeholder";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";

export function Roast() {
  return (
    <Section id="roast" eyebrow="The roast" title="Roasted out back, every Tuesday.">
      <Reveal>
        <div className="max-w-xl space-y-6 leading-relaxed text-muted">
          <p>
            There&apos;s a ten-kilo drum roaster behind the bar, and everything
            we pour went through it within the last two weeks. We buy from a
            couple of small importers we trust, keep two single origins
            rotating with the seasons, and roast on Tuesdays with the door
            propped open so the whole block knows.
          </p>
          <p>
            The house roast stays medium and comfortable on purpose. Coffee
            here is not a test you can fail. If you want to nerd out over
            process and elevation, the person on bar will happily oblige. If
            you just want a good cup while you read, that&apos;s the whole
            idea.
          </p>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <PhotoPlaceholder
          label="The roaster, mid-batch"
          aspect="aspect-[16/9]"
          className="mt-10"
        />
      </Reveal>
    </Section>
  );
}
