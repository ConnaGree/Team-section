"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";
// Replace these with actual imports or static paths
import image1 from "../../../public/image1.png";
import image2 from "../../../public/image2.png";
import image3 from "../../../public/image3.png";
import image4 from "../../../public/image4.png";
import image5 from "../../../public/image5.png";

gsap.registerPlugin(ScrollTrigger);

const teamMembers = [
  { name: "Rolland Becker", title: "Investor relations", image: image1 },
  { name: "Rolland Becker", title: "Investor relations", image: image2 },
  { name: "Rolland Becker", title: "Investor relations", image: image3 },
  { name: "Rolland Becker", title: "Investor relations", image: image4 },
  { name: "Rolland Becker", title: "Investor relations", image: image5 },
];

export default function TeamSection() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const membersRef = useRef([]);

  useEffect(() => {
    gsap.set(membersRef.current, { opacity: 0, y: 60 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=1500",
        pin: true,
        scrub: true,
      },
    });

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 100 },
      { opacity: 1, y: 0, duration: 1 }
    );

    const fadeOrder = [2, 3, 1, 4, 0];
    fadeOrder.forEach((i) => {
      tl.to(
        membersRef.current[i],
        { opacity: 1, y: 0, duration: 1, ease: "none" },
        "+=0.4"
      );
    });

    // Add extra delay after the last member fades in
    tl.to({}, { duration: 1 }); // Increase to 2 or 3 if you want a longer pause
  }, []);

  const sizes = [
    "w-[40vh] mr-[-120px] z-[400]",
    "w-[55vh] mr-[-100px] z-[500]",
    "w-[60vh] z-[1000]",
    "w-[55vh] ml-[-100px] z-[500]",
    "w-[40vh] ml-[-120px] z-[400]",
  ];

  return (
    <section
      ref={sectionRef}
      className="w-full min-h-screen bg-white text-black flex flex-col items-center justify-center relative overflow-hidden h-[100vh]"
    >
      <div className="bg-gradient-to-r from-[rgb(22,49,92)] to-[rgb(39,86,168)] relative w-full py-10 flex flex-col items-center h-full z-10">
        <h1
          ref={titleRef}
          className="text-white text-6xl md:text-[160px] 2xl:text-[210px] font-extrabold tracking-tight fixed top-[10%] left-1/2 -translate-x-1/2 team text-center"
        >
          OUR TEAM
        </h1>

        <div className="flex absolute bottom-[10%] justify-center items-end w-full gap-0">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              ref={(el) => (membersRef.current[idx] = el)}
              className={`flex flex-col items-center text-center transition-all duration-500 ${sizes[idx]}`}
            >
              <div className="relative aspect-[3/3.1] w-full overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)",
                    maskImage:
                      "linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)",
                  }}
                />
                <div className="absolute top-0 left-0 w-full h-full  pointer-events-none" />
              </div>
              <h2 className="font-bold hidden lg:block text-lg mt-3 team text-white">
                {member.name}
              </h2>
              <p className="text-sm hidden lg:block text-white">
                {member.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
