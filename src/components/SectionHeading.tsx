export default function SectionHeading({
  index,
  title,
  kicker,
}: {
  index: string;
  title: string;
  kicker: string;
}) {
  return (
    <div className="reveal mb-10 md:mb-14 flex items-end justify-between gap-6">
      <div>
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
          {index} · {kicker}
        </span>
        <h2 className="mt-3 font-display text-5xl md:text-7xl font-semibold tracking-tight leading-[0.9]">
          {title}
        </h2>
      </div>
      <span className="hidden md:block h-px flex-1 mb-4 bg-linear-to-r from-border via-border to-transparent" />
    </div>
  );
}
