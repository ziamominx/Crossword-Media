import { Plus } from "lucide-react";

export function FaqAccordion({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
            <span className="flex gap-4">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-yellow" />
              <span className="font-display text-[1.02rem] font-medium leading-snug text-navy transition-colors duration-300 group-hover:text-brand-yellow md:text-[1.1rem]">
                {item.question}
              </span>
            </span>
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink/15 text-navy transition-all duration-500 ease-premium group-hover:border-brand-yellow group-open:rotate-45 group-open:border-brand-yellow group-open:bg-brand-yellow">
              <Plus className="h-3.5 w-3.5" />
            </span>
          </summary>
          <div className="max-w-2xl pb-7 pl-[22px] pr-10 text-[0.92rem] leading-relaxed text-ink/60">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
