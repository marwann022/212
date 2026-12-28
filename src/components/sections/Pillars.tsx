"use client";

import Image from "next/image";
import { Link, useSite } from "@/components/layout/Locale";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Pillars() {
  const { ar } = useSite();
  const pillars = [
    {
      number: "01",
      title: (ar ? "نفتح أسواقًا جديدة" : "Build Markets"),
      eyebrow: (ar ? "التوسّع الإقليمي" : "REGIONAL EXPANSION"),
      description: (ar ? "ندرس السوق ونحدّد الفرصة ونضع خطة تجارية تبدأ بدخول السوق وتستمر حتى يترسّخ حضورك في المنطقة." : "We read the market, find the opening, and build the commercial path from first entry to lasting regional presence."),
      image: "/images/contact/market-expansion.png",
    },
    {
      number: "02",
      title: (ar ? "نبني علامات تجارية" : "Build Brands"),
      eyebrow: (ar ? "مكانة العلامة ونموّها" : "POSITIONING & GROWTH"),
      description: (ar ? "نطوّر هوية منتجك وطريقة عرضه ليصبح علامة يعرفها العملاء ويثقون بها عبر أسواق وثقافات مختلفة." : "We turn strong products into brands people understand, trust, and choose across distinct cultures and categories."),
      image: "/images/hero/brand-workshop.jpg",
    },
    {
      number: "03",
      title: (ar ? "نحوّل الأفكار إلى منتجات" : "Make Ideas Real"),
      eyebrow: (ar ? "من الفكرة إلى السوق" : "FROM CONCEPT TO MARKET"),
      description: (ar ? "نعمل مع المبتكرين على اختيار شركاء الإنتاج واتخاذ القرارات اللازمة لتحويل الفكرة إلى منتج قابل للبيع." : "We connect innovation with the partners, decisions, and execution needed to move from possibility to commercial reality."),
      image: "/images/sectors/prefabricated-steel.jpg",
    },
  ];

  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add({
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 801px)",
      }, ({ conditions }) => {
        if (!conditions?.motion) return;
        const desktop = conditions.desktop;

        gsap.utils.toArray<HTMLElement>(".build-chapter").forEach((chapter) => {
          const photo = chapter.querySelector(".build-photo img");
          const line = chapter.querySelector(".build-chapter-line");
          const timeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: chapter,
              start: "top 95%",
              end: "center 42%",
              scrub: desktop ? 0.65 : 0.3,
            },
          });

          timeline
            .fromTo(photo, { scale: desktop ? 1.16 : 1.06 }, { scale: 1 }, 0)
            .fromTo(line, { scaleX: 0 }, { scaleX: 1 }, 0);
        });
      });
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="opportunities" className="build-section" aria-labelledby="pillars-title">
      <header className="build-intro">
        <p className="section-index"><span className="tabular-nums">02</span> {ar ? "ما نقدّمه" : "WHAT WE BUILD"}</p>
        <h2 id="pillars-title">{ar ? <>ثلاثة مجالات.<br />وهدف واحد هو <em>النمو.</em></> : <>Three disciplines.<br />One direction: <em>forward.</em></>}</h2>
        <p>{ar ? "نشاركك في تنفيذ التوصيات ونتابع معك النتائج خطوة بخطوة." : "We do not hand over recommendations. We stay close enough to the work to help create the outcome."}</p>
      </header>

      <div className="build-chapters">
        {pillars.map((pillar) => (
          <article key={pillar.number} className="build-chapter">
            <div className="build-copy">
              <p className="build-kicker"><span aria-hidden="true">{pillar.number}</span>{pillar.eyebrow}</p>
              <h3>{pillar.title}</h3>
              <p className="build-description">{pillar.description}</p>
            </div>
            <div className="build-photo">
              <Image
                src={pillar.image}
                alt=""
                fill
                sizes="(max-width: 800px) calc(100vw - 40px), (max-width: 1600px) 52vw, 830px"
              />
              <i className="build-chapter-line" aria-hidden="true" />
            </div>
          </article>
        ))}
      </div>
      <div className="build-next"><Link href="/contactus#enquiry">{ar ? "ناقش معنا فرصتك القادمة" : "Discuss your next opportunity"}</Link></div>
    </section>
  );
}
