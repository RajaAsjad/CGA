"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { Burst } from "./Logo";

export default function Preloader() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.querySelector(".preloader");
    if (!root) {
      setHide(true);
      return;
    }
    if (reduce) {
      setHide(true);
      return;
    }
    const tl = gsap.timeline({
      onComplete: () => setHide(true),
    });
    tl.fromTo(".preloader .petal", { scale: 0, opacity: 0, transformOrigin: "100% 50%" }, {
      scale: 1,
      opacity: 1,
      stagger: 0.06,
      duration: 0.45,
      ease: "power3.out",
    }).to(root, { yPercent: -100, duration: 0.8, delay: 0.25, ease: "power4.inOut" });
  }, []);

  if (hide) return null;

  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader-inner">
        <Burst size={72} />
        <span>Common Good Alliance</span>
      </div>
    </div>
  );
}
