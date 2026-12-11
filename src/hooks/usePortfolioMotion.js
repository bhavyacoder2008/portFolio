import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function usePortfolioMotion(root) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(root);
        const intro = gsap.timeline({
          defaults: { ease: "power3.out", duration: 0.8 },
        });
        intro
          .from(select(".site-header"), { y: -16, opacity: 0 })
          .from(
            select(".hero > div:first-child > *"),
            { y: 32, opacity: 0, stagger: 0.1 },
            "-=0.5",
          )
          .from(
            select(".hero-feature"),
            { y: 35, rotationY: -8, opacity: 0, duration: 1 },
            "-=0.8",
          );

        select(
          ".section-heading, .project, .portfolio-note, .about-grid, .contact-section",
        ).forEach((section) => {
          gsap.from(section, {
            y: 35,
            opacity: 0,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: { trigger: section, start: "top 92%", once: true },
          });
        });
        gsap.to(select(".scroll-progress"), {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: true },
        });
      },
      root,
    );

    media.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const cleanups = [];
        root.current
          .querySelectorAll(".hero-feature, .project-image")
          .forEach((card) => {
            const tiltX = gsap.quickTo(card, "rotationX", {
              duration: 0.5,
              ease: "power2.out",
            });
            const tiltY = gsap.quickTo(card, "rotationY", {
              duration: 0.5,
              ease: "power2.out",
            });
            gsap.set(card, { transformPerspective: 1000 });
            const move = (event) => {
              const rect = card.getBoundingClientRect();
              tiltX(
                (-(event.clientY - rect.top - rect.height / 2) / rect.height) *
                  5,
              );
              tiltY(
                ((event.clientX - rect.left - rect.width / 2) / rect.width) * 5,
              );
            };
            const reset = () => {
              tiltX(0);
              tiltY(0);
            };
            card.addEventListener("pointermove", move);
            card.addEventListener("pointerleave", reset);
            cleanups.push(() => {
              card.removeEventListener("pointermove", move);
              card.removeEventListener("pointerleave", reset);
            });
          });
        return () => cleanups.forEach((cleanup) => cleanup());
      },
      root,
    );

    return () => media.revert();
  }, [root]);
}
