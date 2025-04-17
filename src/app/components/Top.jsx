"use client";

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export const SplitText = ({ children }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const chars = containerRef.current.querySelectorAll(".char");

    gsap.fromTo(
      chars,
      { y: "100%", opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.03,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  return (
    <span ref={containerRef} className="inline-block overflow-hidden">
      {children.split("").map((char, index) => (
        <span key={index} className="char inline-block">
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
};

export const HeadingLine = ({ children }) => (
  <div className="block overflow-hidden">
    <SplitText>{children}</SplitText>
  </div>
);

const Top = () => {
  return (
    <div className="h-screen bg-[#f5c508] text-black flex items-center justify-center">
      <h1 className="text-[150px] tracking-tighter text-center leading-[100%] font-semibold uppercase">
        <HeadingLine>Crowd Ukraine</HeadingLine>
      </h1>
    </div>
  );
};

export default Top;
