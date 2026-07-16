import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { menuSections, shop } from "@/lib/content";

export function Menu() {
  return (
    <Section id="menu" eyebrow="The menu" title="Brewed slow, priced fair.">
      <div className="space-y-14">
        {menuSections.map((group) => (
          <div key={group.heading}>
            <Reveal>
              <h3 className="font-display text-xl text-terracotta">
                {group.heading}
              </h3>
            </Reveal>
            <div className="mt-4">
              {group.items.map((menuItem, i) => (
                <Reveal key={menuItem.title} delay={i * 0.04}>
                  <div className="flex items-baseline justify-between gap-6 border-b border-line py-5">
                    <div>
                      <h4 className="font-display text-lg">{menuItem.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {menuItem.description}
                      </p>
                    </div>
                    <span className="shrink-0 font-display text-lg text-terracotta">
                      {menuItem.price}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Reveal delay={0.1}>
        <p className="mt-12 text-sm leading-relaxed text-muted">
          Ordering for the office?{" "}
          <a
            href={shop.phoneHref}
            className="font-bold text-terracotta underline decoration-terracotta/40 underline-offset-4 transition-colors hover:decoration-terracotta"
          >
            Call {shop.phoneDisplay}
          </a>{" "}
          and we&apos;ll have a carrier ready when you walk in.
        </p>
      </Reveal>
    </Section>
  );
}
