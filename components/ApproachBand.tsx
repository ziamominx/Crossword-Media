import { CalendarDays, ClipboardList, Rocket, Sparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const steps = [
  { label: "Brief", icon: ClipboardList },
  { label: "Plan", icon: CalendarDays },
  { label: "Create", icon: Sparkles },
  { label: "Deliver", icon: Rocket },
];

/** Dark band: "Our Approach" alongside the four steps as a connected timeline. */
export function ApproachBand() {
  return (
    <section className="relative overflow-hidden bg-[#0a1628] py-8 md:py-10">
      <div className="shell flex flex-col gap-7 lg:flex-row lg:items-center lg:gap-0">
        <Reveal className="shrink-0 lg:flex lg:min-h-[104px] lg:items-center lg:border-r lg:border-white/25 lg:pr-12">
          <h2 className="font-logo text-[clamp(1.6rem,2.1vw,2rem)] font-extrabold leading-[1.05] tracking-[-0.025em] text-white">
            Our
            <br />
            Approach
          </h2>
        </Reveal>

        <ol className="relative grid flex-1 grid-cols-2 gap-y-8 sm:grid-cols-4 lg:pl-12">
          <span className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[27px] hidden h-[2px] bg-brand-yellow/80 sm:block" />
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal
                key={step.label}
                as="li"
                delay={((index % 4) + 1) as 1 | 2 | 3 | 4}
                className="group relative text-center"
              >
                <span className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-brand-yellow bg-[#0a1628] transition-all duration-500 ease-premium group-hover:-translate-y-1.5 group-hover:bg-brand-yellow group-hover:shadow-[0_0_0_7px_rgba(245,185,0,0.14),0_18px_36px_-16px_rgba(245,185,0,0.55)]">
                  <Icon
                    className="h-6 w-6 text-brand-yellow transition-all duration-500 ease-premium group-hover:rotate-6 group-hover:scale-110 group-hover:text-[#0a1628]"
                    strokeWidth={1.8}
                  />
                </span>
                <span className="mt-3 block font-logo text-[0.98rem] font-semibold tracking-[-0.01em] text-white transition-colors duration-300 group-hover:text-brand-yellow">
                  {step.label}
                </span>
              </Reveal>
            );
          })}
        </ol>
      </div>

    </section>
  );
}
