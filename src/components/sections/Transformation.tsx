"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";
import { useLanguage } from "@/components/layout/LanguageContext";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Transformation() {
  const { isAr } = useLanguage();
  const root = useRef<HTMLElement>(null);
  const degree = useRef<HTMLSpanElement>(null);
  const [boiling, setBoiling] = useState(false);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(min-width: 1001px) and (prefers-reduced-motion: no-preference)", () => {
        const state = { value: 211 };
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top 84px",
            end: "+=75%",
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
          },
        });

        timeline
          .to(".threshold-meter-fill", { scaleX: 1, ease: "none" }, 0)
          .to(state, {
            value: 212,
            ease: "none",
            onUpdate: () => {
              const reached = state.value > 211.96;
              if (degree.current) degree.current.textContent = reached ? "212" : state.value.toFixed(1);
              setBoiling((prev) => (prev === reached ? prev : reached));
            },
          }, 0)
          .to(".threshold-before", { opacity: 0.22, xPercent: -8, ease: "power2.inOut" }, 0.12)
          .to(".threshold-after", { opacity: 1, xPercent: 0, ease: "power2.inOut" }, 0.18)
          .from(".threshold-outcome", { y: 20, stagger: 0.08, ease: "power3.out" }, 0.42);
      });

      media.add("(max-width: 1000px) and (prefers-reduced-motion: no-preference)", () => {
        const state = { value: 211 };

        // Start with the 211->212 readout centered in the stage and story info tucked below.
        gsap.set(".threshold-board", { yPercent: 26 });
        gsap.set(".threshold-footer", { opacity: 0, y: 34 });
        gsap.set(".threshold-outcome", { opacity: 0, y: 22 });
        gsap.set(".threshold-after", { opacity: 0.26, xPercent: 0 });
        gsap.set(".threshold-before", { opacity: 0.72, xPercent: 0 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: () => `top ${window.innerWidth <= 650 ? 72 : 84}px`,
            end: "+=230%",
            pin: true,
            pinSpacing: true,
            scrub: 0.55,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Stage 1 (0 -> 0.34): Heat climbs 211.0 -> 212°F while centered in view.
        timeline
          .to(".threshold-meter-fill", { scaleX: 1, duration: 0.34, ease: "none" }, 0)
          .to(
            state,
            {
              value: 212,
              duration: 0.34,
              ease: "none",
              onUpdate: () => {
                const reached = state.value > 211.96;
                if (degree.current) degree.current.textContent = reached ? "212" : state.value.toFixed(1);
                setBoiling((prev) => (prev === reached ? prev : reached));
              },
            },
            0,
          )
          .to(".threshold-before", { opacity: 0.24, duration: 0.26, ease: "power2.inOut" }, 0.08)
          .to(".threshold-after", { opacity: 1, duration: 0.26, ease: "power2.inOut" }, 0.1)

          // Stage 2 (0.34 -> 0.48): 212°F locks at the top-center anchor while the headline glides up.
          .to(".threshold-board", { yPercent: 0, duration: 0.16, ease: "power2.inOut" }, 0.34)
          .to(".threshold-footer", { opacity: 1, y: 0, duration: 0.18, ease: "power2.out" }, 0.4)

          // Stage 3 (0.56 -> 0.90): Reveal the three boiling-point pillars sequentially from below.
          .to(
            ".threshold-outcome",
            { opacity: 1, y: 0, duration: 0.14, stagger: 0.12, ease: "power2.out" },
            0.56,
          )
          .to(".threshold-scroll-cue", { opacity: 0, duration: 0.1, ease: "power1.out" }, 0.84)

          // Stage 4 (0.90 -> 1.00): Brief reading pause before unpinning to the rest of the page.
          .to({}, { duration: 0.12 }, 0.9);
      });

      media.add("(prefers-reduced-motion: reduce)", () => {
        if (degree.current) degree.current.textContent = "212";
        setBoiling(true);
        gsap.set(".threshold-meter-fill", { scaleX: 1 });
        gsap.set(".threshold-before", { opacity: 0.32 });
        gsap.set(".threshold-after", { opacity: 1 });
        gsap.set(".threshold-board", { yPercent: 0 });
        gsap.set(".threshold-footer, .threshold-outcome", { opacity: 1, y: 0 });
      });

      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="story" className={`transformation${boiling ? " is-boiling" : ""}`} aria-labelledby="transformation-title">
      <div className="threshold-grid" aria-hidden="true" />

      <div className="threshold-stage">
        <header className="threshold-header">
          <p className="section-index"><span className="tabular-nums">01</span> {isAr ? "الدرجة الإضافية" : "THE EXTRA DEGREE"}</p>
          <p>{isAr ? "الإمكانيات موجودة، لكن نقطة التحوّل هي الفارق." : "Potential is common. The point of transformation is not."}</p>
        </header>

        <div className="threshold-board" aria-label={isAr ? "التحوّل من 211 إلى 212 درجة فهرنهايت" : "The change from 211 to 212 degrees Fahrenheit"}>
          <div className="threshold-side threshold-before">
            <span>211<sup className="degree-unit">°F</sup></span>
            <small>{isAr ? "حرارة · إمكانيات" : "HEAT · POTENTIAL"}</small>
          </div>

          <div className="threshold-core">
            <p>{boiling ? (isAr ? "نقطة الغليان" : "BOILING POINT") : (isAr ? "نقطة التحوّل" : "THRESHOLD")}</p>
            <div className="threshold-readout"><span ref={degree}>{boiling ? "212" : "211.0"}</span><sup>°F</sup></div>
            <div className="threshold-meter" aria-hidden="true"><i className="threshold-meter-fill" /><b /></div>
          </div>

          <div className="threshold-side threshold-after">
            <span>212<sup className="degree-unit">°F</sup></span>
            <small>{isAr ? "بخار · انطلاق" : "STEAM · MOVEMENT"}</small>
          </div>
        </div>

        <div className="threshold-footer">
          <h2 id="transformation-title">
            {isAr ? (
              <>الدرجة الإضافية<br />تحوّل الإمكانيات<br />إلى <em>انطلاق.</em></>
            ) : (
              <>The extra degree<br />turns potential<br />into <em>momentum.</em></>
            )}
          </h2>
          <div className="threshold-outcomes">
            <div className="threshold-outcome">
              <span className="tabular-nums">01</span>
              <strong>{isAr ? "الاستراتيجية" : "Strategy"}</strong>
              <p>{isAr ? "تحديد الفرصة الحقيقية التي تستحق الدخول." : "Find the exact opening worth pursuing."}</p>
            </div>
            <div className="threshold-outcome">
              <span className="tabular-nums">02</span>
              <strong>{isAr ? "الوصول" : "Access"}</strong>
              <p>{isAr ? "الربط المباشر بالسوق وصنّاع القرار المناسبين." : "Connect the right market and decision makers."}</p>
            </div>
            <div className="threshold-outcome">
              <span className="tabular-nums">03</span>
              <strong>{isAr ? "التنفيذ" : "Execution"}</strong>
              <p>{isAr ? "تحويل الفرصة إلى نتائج ملموسة وقابلة للقياس." : "Convert the opportunity into measurable movement."}</p>
            </div>
          </div>
        </div>

        <p className="threshold-scroll-cue" aria-hidden="true">
          <span>
            {boiling
              ? (isAr ? "كمّل السكرول" : "KEEP SCROLLING")
              : (isAr ? "اسكرول للوصول إلى 212°F" : "SCROLL TO REACH 212°F")}
          </span>
        </p>
      </div>
    </section>
  );
}
