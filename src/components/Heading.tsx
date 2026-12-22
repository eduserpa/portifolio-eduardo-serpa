import { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Heading({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal className="grid gap-5 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
      <h2 className="titulo font-black uppercase">{title}</h2>
      <p className="max-w-[56ch] text-[17px] leading-relaxed opacity-90">{children}</p>
    </Reveal>
  );
}
