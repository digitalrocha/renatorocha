import { proofItems } from "@/data/site";

export function ProofStrip() {
  const group = (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {proofItems.map(item => (
        <div key={item} className="flex items-center gap-8">
          <span className="label-mono whitespace-nowrap text-[11px] text-ink/75">
            {item}
          </span>
          <span
            className="h-1.5 w-1.5 rotate-45 bg-ink/35"
            aria-hidden="true"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div
      className="marquee overflow-hidden border-y border-ink/10 bg-acid py-4"
      aria-label="Especialidades e reconhecimentos"
    >
      <div className="marquee-track flex w-max">
        {group}
        {group}
      </div>
    </div>
  );
}
