"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";
import scrollSvg from "scroll-svg";
import { image1, image2, image3, image4, image5 } from "../../../public";
import { HeadingLine } from "./Top";

gsap.registerPlugin(ScrollTrigger);

export default function Slogan() {
  const teamRefs = useRef([]);
  const boardRefs = useRef([]);
  const svgRef = useRef(null);

  teamRefs.current = [];
  boardRefs.current = [];

  const addToTeamRefs = (el) => {
    if (el && !teamRefs.current.includes(el)) {
      teamRefs.current.push(el);
    }
  };

  const addToBoardRefs = (el) => {
    if (el && !boardRefs.current.includes(el)) {
      boardRefs.current.push(el);
    }
  };

  useEffect(() => {
    // Animate Team Members
    gsap.fromTo(
      teamRefs.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        stagger: 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: teamRefs.current[0],
          start: "top 80%",
        },
      }
    );

    // Animate Board Members
    gsap.fromTo(
      boardRefs.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        stagger: 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: boardRefs.current[0],
          start: "top 80%",
        },
      }
    );

    // Animate SVG paths with scrollSvg
    if (svgRef.current) {
      const paths = svgRef.current.querySelectorAll(
        ".runway-is-better-path-0, .runway-is-better-path-1, .runway-is-better-path-2"
      );
      paths.forEach((path) => {
        scrollSvg(path, {
          draw_origin: "top",
          offset: 0,
          speed: 1,
          invert: false,
          undraw: false,
        });
      });
    }
  }, []);

  const teamMembers = [
    { name: "Rolland Becker", title: "Investor relations", image: image1 },
    { name: "Matthias Rohig", title: "Corporate Development", image: image2 },
    { name: "Alexander Tebbe", title: "Founder", image: image3 },
    { name: "Benjamin Welling", title: "Finance", image: image4 },
    { name: "Rebeka Adam", title: "Business Administration", image: image5 },
  ];

  const sizes = [
    "w-[55vh] mr-[-90px] z-[400]",
    "w-[55vh] mr-[-70px] z-[500]",
    "w-[55vh] z-[1000]",
    "w-[55vh] ml-[-70px] z-[500]",
    "w-[55vh] ml-[-90px] z-[400]",
  ];

  return (
    <div className="relative h-auto px-[3rem] overflow-x-hidden pt-[5rem] bg-gradient-to-r from-[rgb(22,49,92)] to-[rgb(39,86,168)]">
      {/* SVG Path Animation */}
      <div
        className="absolute top-0 left-[-10%] w-full h-full pointer-events-none z-0"
        ref={svgRef}
      >
        <svg
          width="100%"
          height="100%"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 3325"
          className=""
        >
          <g clipPath="url(#clip0)">
            <path
              className="runway-is-better-path-0"
              d="M928.999 1070.39L928.999 863C928.999 642.086 1108.09 463 1329 463L1440.22 463"
              strokeLinecap="round"
              stroke="#FFC655"
              strokeWidth="30"
              style={{
                strokeDashoffset: -947.015,
                strokeDasharray: "0px, 999999px",
                opacity: 1,
              }}
            />
            <path
              className="runway-is-better-path-1"
              d="M929 1001L929 415.001C929 194.087 749.913 15.0002 528.999 15.0005L-0.0078125 15.0012"
              stroke="#DD8411"
              strokeLinecap="round"
              strokeWidth="30"
              style={{
                strokeDashoffset: -1743.41,
                strokeDasharray: "0px, 999999px",
                opacity: 1,
              }}
            />
            <path
              className="runway-is-better-path-2"
              d="M96.3359 3289.47V1549.47C96.3359 1439.01 185.879 1349.47 296.336 1349.47H728.997C839.454 1349.47 928.997 1259.87 928.997 1149.41C928.998 897.4 928.999 707.809 929 415C929 194.086 1108.09 15 1329 15H1439.99"
              stroke="#F9A600"
              strokeLinecap="round"
              strokeWidth="30"
              style={{
                strokeDashoffset: -4274.92,
                strokeDasharray: "0px, 999999px",
                opacity: 1,
              }}
            />
          </g>
          <defs>
            <clipPath id="clip0">
              <rect width="1440" height="3325" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="header__section">
          <h1 className="text-[138px] leading-[80%] w-[100%] font-semibold text-white">
            <HeadingLine>We are</HeadingLine>
            <HeadingLine>change</HeadingLine>
            <HeadingLine>makers.</HeadingLine>
          </h1>
          <p className="text-white w-[40%] mt-[2rem]">
            Model, plan, and align your business with a modern, intuitive
            experience designed for everyone on your team.
          </p>
        </div>

        {/* Our Team Section */}
        <div className="team__section pt-[10rem] flex flex-col w-full pl-[10rem]">
          <h1 className="text-[98px] font-semibold text-white">
            <HeadingLine>Our Team</HeadingLine>
          </h1>
          <div className="flex gap-0">
            {teamMembers.map((member, idx) => (
              <div
                key={idx}
                ref={addToTeamRefs}
                className={`flex flex-col transition-all duration-500 ${sizes[idx]}`}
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
                </div>
                <h2 className="font-bold text-center hidden lg:block text-lg mt-3 text-white">
                  {member.name}
                </h2>
                <p className="text-sm text-center hidden lg:block text-white">
                  {member.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Board Section */}
        <div className="team__section pt-[10rem] flex flex-col w-full pl-[15rem]">
          <h1 className="text-[98px] w-[60%] leading-[95%] font-semibold text-white">
            <HeadingLine>Our board </HeadingLine>
            <HeadingLine>of directors</HeadingLine>
          </h1>
          <div className="flex gap-0">
            {teamMembers.slice(1, teamMembers.length - 1).map((member, idx) => (
              <div
                key={idx}
                ref={addToBoardRefs}
                className={`flex flex-col transition-all duration-500 ${sizes[idx]}`}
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
                </div>
                <h2 className="font-bold text-center hidden lg:block text-lg mt-3 text-white">
                  {member.name}
                </h2>
                <p className="text-sm text-center hidden lg:block text-white">
                  {member.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="team__section pt-[10rem] flex flex-col w-full pl-[15rem]">
          <h1 className="text-[98px] w-[60%] leading-[95%] font-semibold text-white">
            <HeadingLine>Our partners </HeadingLine>
          </h1>
        </div>
      </div>
    </div>
  );
}
