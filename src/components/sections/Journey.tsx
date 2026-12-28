"use client";

import { useSite } from "@/components/layout/Locale";

import { arabicPhases } from "@/data/about-ar";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const englishSteps = [
  ["01", "Discover", "Understand the ambition, product, and regional opportunity."],
  ["02", "Evaluate", "Test market fit, commercial viability, and the route forward."],
  ["03", "Position", "Shape the proposition, pricing, and story for the right audience."],
  ["04", "Connect", "Build the qualified distributor, developer, and partner network."],
  ["05", "Launch", "Turn the plan into active market entry and a real project pipeline."],
  ["06", "Grow", "Measure performance, strengthen the network, and expand with intent."],
];

const arabicSteps = [
  "نتعرّف على طموحك ومنتجك والفرص المتاحة في المنطقة.",
  "نختبر ملاءمة المنتج للسوق وجدواه التجارية ونحدّد الخطوة التالية.",
  "نحدّد ما يميّز المنتج وسعره وكيفية تقديمه للجمهور المناسب.",
  "نكوّن شبكة من الموزّعين والمطوّرين والشركاء المؤهّلين.",
  "ننفّذ خطة دخول السوق ونبدأ العمل على فرص مشروعات فعلية.",
  "نقيس الأداء ونقوّي شبكة الشركاء ونتوسّع وفق أهداف محدّدة.",
].map((description, index) => [englishSteps[index][0], arabicPhases[index], description]);

export function Journey() {
  const { ar } = useSite();
  const phases = ar ? arabicSteps : englishSteps;
  const root = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activePhase, setActivePhase] = useState(0);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(min-width: 1001px) and (prefers-reduced-motion: no-preference)", () => {
        const steps = gsap.utils.toArray<HTMLElement>(".journey-step");
        gsap.set(steps, {
          autoAlpha: (index: number) => index === 0 ? 1 : 0,
          y: (index: number) => index === 0 ? 0 : 48,
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top 84px",
            end: "+=160%",
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(phases.length - 1, Math.floor(self.progress * phases.length));
              setActivePhase(idx);
            },
          },
        });

        triggerRef.current = timeline.scrollTrigger ?? null;

        timeline.to(".journey-progress", { scaleX: 1, ease: "none", duration: 6 }, 0);
        steps.slice(1).forEach((step, index) => {
          const previous = steps[index];
          const at = index + 0.72;
          timeline
            .to(previous, { autoAlpha: 0, y: -46, duration: 0.28 }, at)
            .to(step, { autoAlpha: 1, y: 0, duration: 0.38 }, at + 0.12);
        });

        // If the page landed on /#process while Transformation above was pinning,
        // align once to this trigger's start (below the sticky header) without timed overrides.
        if (window.location.hash === "#process") {
          let userInteracted = false;
          const markInteracted = () => {
            userInteracted = true;
            window.removeEventListener("wheel", markInteracted);
            window.removeEventListener("touchstart", markInteracted);
            window.removeEventListener("pointerdown", markInteracted);
            window.removeEventListener("keydown", markInteracted);
            ScrollTrigger.removeEventListener("refresh", alignToProcess);
          };
          const alignToProcess = () => {
            if (userInteracted || window.location.hash !== "#process") return;
            const st = triggerRef.current;
            if (st) {
              window.scrollTo({ top: st.start, behavior: "instant" as ScrollBehavior });
            }
          };

          window.addEventListener("wheel", markInteracted, { passive: true, once: true });
          window.addEventListener("touchstart", markInteracted, { passive: true, once: true });
          window.addEventListener("pointerdown", markInteracted, { passive: true, once: true });
          window.addEventListener("keydown", markInteracted, { once: true });
          ScrollTrigger.addEventListener("refresh", alignToProcess);
          alignToProcess();

          return () => {
            markInteracted();
          };
        }
      });

      return () => {
        triggerRef.current = null;
        media.revert();
      };
    },
    { scope: root },
  );

  const jumpToPhase = (index: number) => {
    setActivePhase(index);
    const st = triggerRef.current;
    if (!st) return;
    const targetProgress = index === 0 ? 0 : (index + 0.35) / phases.length;
    const targetScroll = st.start + (st.end - st.start) * Math.min(1, targetProgress);
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  return (
    <section ref={root} id="process" className="journey" aria-labelledby="journey-title">
      <div className="journey-inner">
        <aside className="journey-intro" data-section="05">
          <p className="section-index"><span className="tabular-nums">05</span> {ar ? "منهجية العمل" : "OUR METHODOLOGY"}</p>
          <h2 id="journey-title">{ar ? <>من أول تواصل<br />إلى نتائج<br /><em>ملموسة.</em></> : <>A clear route<br />from interest<br />to <em>impact.</em></>}</h2>
          <p>{ar ? "ست مراحل، لكل منها نتائج واضحة." : "Six phases. Defined deliverables. No vague promises."}</p>
        </aside>

        <div className="journey-stage">
          <div className="journey-mobile-nav" aria-label={ar ? "مراحل العمل" : "Methodology phases"}>
            {phases.map(([number, title], index) => (
              <button
                type="button"
                key={number}
                className={activePhase === index ? "is-active" : ""}
                aria-pressed={activePhase === index}
                onClick={() => setActivePhase(index)}
              >
                <span>{number}</span>{title}
              </button>
            ))}
          </div>
          <div className="journey-steps">
            {phases.map(([number, title, description], index) => (
              <article className={`journey-step${activePhase === index ? " is-mobile-active" : ""}`} key={number}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>

          <div className="journey-rail" role="tablist" aria-label={ar ? "انتقل إلى إحدى مراحل العمل" : "Jump to methodology phase"}>
            <i className="journey-progress" aria-hidden="true" />
            {phases.map(([number, title], index) => (
              <button
                type="button"
                role="tab"
                aria-selected={activePhase === index}
                className={activePhase === index ? "is-active" : ""}
                key={number}
                onClick={() => jumpToPhase(index)}
              >
                <b>{number}</b>{title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
