import { Reveal } from "@/components/Reveal";

type Step = { step: string; title: string; description: string };

export function ProcessTimeline({
  steps,
  tone = "light",
}: {
  steps: Step[];
  tone?: "light" | "dark";
}) {
  const light = tone === "light";
  return (
    <div className="mt-14">
      <div className="relative">
        <div
          className={`absolute left-0 right-0 top-[13px] hidden h-px lg:block ${
            light ? "bg-white/15" : "bg-ink/15"
          }`}
        />
        <div className="grid gap-10 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => (
            <Reveal key={step.step} delay={((index % 4) + 1) as 1 | 2 | 3 | 4}>
              <div className="relative flex gap-5 lg:block">
                <div className="relative flex flex-col items-center lg:items-start">
                  <span
                    className={`relative z-10 flex h-[27px] w-[27px] shrink-0 items-center justify-center rounded-full border text-[0.6rem] font-semibold ${
                      light
                        ? "border-brand-yellow bg-navy text-brand-yellow"
                        : "border-navy bg-white text-navy"
                    }`}
                  >
                    {step.step}
                  </span>
                  <span
                    className={`mt-2 w-px flex-1 lg:hidden ${
                      light ? "bg-white/15" : "bg-ink/15"
                    }`}
                  />
                </div>
                <div className="pb-2 lg:mt-6">
                  <h3
                    className={`font-display text-[1.02rem] font-medium uppercase tracking-[0.02em] ${
                      light ? "text-white" : "text-navy"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`mt-2.5 max-w-xs text-[0.86rem] leading-relaxed ${
                      light ? "text-white/50" : "text-ink/55"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
