import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { hours, shop } from "@/lib/content";

export function Visit() {
  return (
    <Section id="visit" eyebrow="Hours & Location" title="Come warm up.">
      <Reveal>
        <dl className="text-sm">
          {hours.map((row) => (
            <div
              key={row.day}
              className="flex items-baseline justify-between gap-4 border-b border-line py-3.5"
            >
              <dt className="font-bold tracking-[0.2em] text-muted uppercase">
                {row.day}
              </dt>
              <dd className="font-bold text-roast">{row.time}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10">
          <p className="text-xs font-bold tracking-[0.25em] text-muted uppercase">
            Find us
          </p>
          <p className="mt-3 text-lg">{shop.address}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={shop.phoneHref}
              className="border border-terracotta px-6 py-3 text-sm font-bold tracking-[0.15em] text-terracotta uppercase transition-colors duration-300 hover:bg-terracotta hover:text-cream"
            >
              Call {shop.phoneDisplay}
            </a>
            <a
              href={shop.mapLink}
              target="_blank"
              rel="noreferrer"
              className="px-2 py-3 text-sm font-bold text-muted transition-colors hover:text-roast"
            >
              Get directions ↗
            </a>
          </div>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="mt-10 aspect-[16/9] border border-line">
          <iframe
            src={shop.mapEmbed}
            title="Map showing the Louisville, KY area (demo placeholder)"
            className="map-warm h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Reveal>
    </Section>
  );
}
