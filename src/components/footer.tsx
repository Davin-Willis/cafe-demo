import { shop } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-forest text-cream">
      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-10 sm:px-10 lg:px-14">
        <p className="font-display text-lg">
          Wren <span className="text-terracotta">&amp;</span> Kettle
        </p>
        <p className="text-xs leading-relaxed text-cream/60">
          {shop.address} ·{" "}
          <a href={shop.phoneHref} className="hover:text-cream">
            {shop.phoneDisplay}
          </a>
        </p>
        <p className="text-xs leading-relaxed text-cream/60">
          Demo site by{" "}
          <a
            href={shop.builderUrl}
            target="_blank"
            rel="noreferrer"
            className="text-cream/80 underline underline-offset-4 transition-colors hover:text-cream"
          >
            {shop.builderName}
          </a>
          . Fictional business, all details are placeholders.
        </p>
      </div>
    </footer>
  );
}
