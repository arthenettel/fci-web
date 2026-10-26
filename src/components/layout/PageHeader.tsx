import { Ribbons } from "@/components/decor/Ribbons";

export function PageHeader({ title, intro, accent = "var(--color-itcc)" }: { title: string; intro: string; accent?: string }) {
  return (
    <header className="relative -mt-[68px] overflow-hidden bg-sky pt-[68px]">
      <Ribbons className="absolute -right-24 -top-10 h-[130%] w-[60%] opacity-70" />
      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-14 sm:px-6">
        <span className="block h-1.5 w-14 rounded-full" style={{ background: accent }} />
        <h1 className="mt-5 font-display text-[clamp(2.3rem,5.5vw,4rem)] font-extrabold leading-[1] tracking-[-0.02em] text-ink">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-body">{intro}</p>
      </div>
    </header>
  );
}
