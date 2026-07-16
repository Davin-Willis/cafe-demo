import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-10 border-b border-line py-20 last:border-b-0 sm:py-24">
      <div className="mx-auto max-w-3xl px-6 sm:px-10 lg:px-14">
        <Reveal>
          <p className="text-xs font-bold tracking-[0.25em] text-terracotta uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-5 font-display text-3xl leading-tight text-balance sm:text-4xl">
            {title}
          </h2>
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
