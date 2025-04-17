"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { FaApple, FaGoogle } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa6";
import { IoLogoGithub } from "react-icons/io";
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

  const circleRefs = useRef([]);
  circleRefs.current = [];

  const addToCircleRefs = (el) => {
    if (el && !circleRefs.current.includes(el)) {
      circleRefs.current.push(el);
    }
  };

  useEffect(() => {
    if (svgRef.current) {
      const paths = svgRef.current.querySelectorAll(
        ".runway-is-better-path-0, .runway-is-better-path-1, .runway-is-better-path-2"
      );

      paths.forEach((path) => {
        scrollSvg(path, {
          draw_origin: "center",
          offset: 0,
          speed: 1.2,
          invert: true,
          undraw: false,
          callback(progress) {
            // Animate circles when path reaches near them
            const pathLength = path.getTotalLength();

            circleRefs.current.forEach((circle, idx) => {
              const cx = parseFloat(circle.getAttribute("cx"));
              const cy = parseFloat(circle.getAttribute("cy"));
              const point = path.getPointAtLength(progress * pathLength);

              const dx = point.x - cx;
              const dy = point.y - cy;
              const distance = Math.sqrt(dx * dx + dy * dy);

              if (distance < 10 && !circle.classList.contains("animated")) {
                circle.classList.add("animated");
                gsap.fromTo(
                  circle,
                  { scale: 0, transformOrigin: "center", fill: "#ffc655" },
                  {
                    scale: 1.5,
                    duration: 0.5,
                    yoyo: true,
                    repeat: 1,
                    ease: "power2.out",
                  }
                );
              }
            });
          },
        });
      });
    }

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
          draw_origin: "center",
          offset: 0,
          speed: 1.2,
          invert: true,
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
    <div className="relative overflow-hidden pt-[20rem] bg-gradient-to-r from-[rgb(22,49,92)] to-[rgb(39,86,168)]">
      {/* SVG Path Animation */}
      <div
        className="absolute top-0 pt-[20vh]  w-[105%] ml-[-5%] h-full pointer-events-none z-0"
        ref={svgRef}
      >
        <svg
          id="Layer_1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 247.62 559.98"
          className="overflow-y-hidden w-[105%]"
        >
          <path
            d="M158.99,131.35v13.99c0-37.21,30.16-67.37,67.37-67.37h18.73"
            style={{
              fill: "none",
              stroke: "#597fb2",
              strokeMiterlimit: 10,
              strokeWidth: "5.05px",
            }}
          />
          <path
            d="M158.99,132.71v-62.82c0-37.21-30.16-67.37-67.37-67.37H2.53"
            style={{
              fill: "none",
              stroke: "#597fb2",
              strokeMiterlimit: 10,
              strokeWidth: "5.05px",
            }}
          />
          <path
            d="M18.75,554.02v-293.05c1.23-17.22-8.41-79.59,32-82.68l70.06-.74c23.1.82,38.18-14.28,38.18-32.88,0-42.44,0-25.45,0-74.76,0-37.21,30.16-67.37,67.37-67.37h18.69"
            style={{
              fill: "none",
              stroke: "#597fb2",
              strokeMiterlimit: 10,
              strokeWidth: "5.05px",
            }}
          />
          <path
            className="runway-is-better-path-0"
            d="M158.99,131.35v13.99c0-37.21,30.16-67.37,67.37-67.37h18.73"
            style={{
              fill: "none",
              stroke: "#ffc655",
              strokeDasharray: "0 168420.89",
              strokeDashoffset: "-159.5px",
              strokeLinecap: "round",
              strokeMiterlimit: 10,
              strokeWidth: "5.05px",
            }}
          />
          <path
            className="runway-is-better-path-1"
            d="M158.99,132.71v-62.82c0-37.21-30.16-67.37-67.37-67.37H2.53"
            style={{
              fill: "none",
              stroke: "#dd8411",
              strokeDasharray: "0 168420.89",
              strokeDashoffset: "-293.63px",
              strokeLinecap: "round",
              strokeMiterlimit: 10,
              strokeWidth: "5.05px",
            }}
          />
          <path
            className="runway-is-better-path-2"
            d="M18.75,554.02v-293.05c0-28.36-4-75.53,26.27-81.77l85.06-2.23c9.07.43,30.61-12.1,28.91-32.3,0-42.44,0-25.45,0-74.77,0-37.21,30.16-67.37,67.37-67.37h18.69"
            style={{
              fill: "none",
              stroke: "#f5c508",
              strokeDasharray: "0 168420.89",
              strokeDashoffset: "-719.99px",
              strokeLinecap: "round",
              strokeMiterlimit: 10,
              strokeWidth: "5.05px",
            }}
          />
          {/* <circle
            ref={addToCircleRefs}
            cx="18.75"
            cy="553.66"
            r="6.32"
            style={{ fill: "#597fb2" }}
          /> */}
          <g style={{ opacity: 0 }}>
            <path
              d="M18.75,550.92h0c1.51,0,2.74,1.23,2.74,2.74h0c0,1.51-1.23,2.74-2.74,2.74h0c-1.51,0-2.74-1.23-2.74-2.74h0c0-1.51,1.23-2.74,2.74-2.74Z"
              style={{ fill: "#192227" }}
            />
            <path
              d="M17.3,553.78l1.38,1.13"
              style={{
                fill: "none",
                stroke: "#fdfcfc",
                strokeMiterlimit: 10,
                strokeWidth: "0.44px",
              }}
            />
            <path
              d="M20.36,552.56l-1.99,2.37"
              style={{
                fill: "none",
                stroke: "#fdfcfc",
                strokeMiterlimit: 10,
                strokeWidth: "0.44px",
              }}
            />
          </g>
          {/* <circle
            ref={addToCircleRefs}
            cx="18.75"
            cy="411.43"
            r="6.32"
            style={{ fill: "#597fb2" }}
          /> */}
          <g style={{ opacity: 0 }}>
            <path
              d="M18.75,408.69h0c1.51,0,2.74,1.23,2.74,2.74h0c0,1.51-1.23,2.74-2.74,2.74h0c-1.51,0-2.74-1.23-2.74-2.74h0c0-1.51,1.23-2.74,2.74-2.74Z"
              style={{ fill: "#192227" }}
            />
            <path
              d="M17.3,411.54l1.38,1.13"
              style={{
                fill: "none",
                stroke: "#fdfcfc",
                strokeMiterlimit: 10,
                strokeWidth: "0.44px",
              }}
            />
            <path
              d="M20.36,410.33l-1.99,2.37"
              style={{
                fill: "none",
                stroke: "#fdfcfc",
                strokeMiterlimit: 10,
                strokeWidth: "0.44px",
              }}
            />
          </g>
          {/* <circle
            ref={addToCircleRefs}
            cx="18.75"
            cy="268.83"
            r="6.32"
            style={{ fill: "#597fb2" }}
          /> */}
          <g style={{ opacity: 0 }}>
            <path
              d="M18.75,266.1h0c1.51,0,2.74,1.23,2.74,2.74h0c0,1.51-1.23,2.74-2.74,2.74h0c-1.51,0-2.74-1.23-2.74-2.74h0c0-1.51,1.23-2.74,2.74-2.74Z"
              style={{ fill: "#192227" }}
            />
            <path
              d="M17.3,268.95l1.38,1.13"
              style={{
                fill: "none",
                stroke: "#fdfcfc",
                strokeMiterlimit: 10,
                strokeWidth: "0.44px",
              }}
            />
            <path
              d="M20.36,267.74l-1.99,2.37"
              style={{
                fill: "none",
                stroke: "#fdfcfc",
                strokeMiterlimit: 10,
                strokeWidth: "0.44px",
              }}
            />
          </g>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 pt-[40vh]">
        <div className="header__section ml-[3vw]">
          <h1 className="lg:text-[7.5vw] leading-[90%] w-[100%] font-semibold text-white">
            <HeadingLine>We are change </HeadingLine>
            <HeadingLine>makers</HeadingLine>
          </h1>
          <p className="text-white text-[1.5rem] leading-[150%] 2xl:leading-[150%] 2xl:text-[1.4vw] w-[30%] mt-[2rem] opacity-80">
            Model, plan, and align your business with a modern, intuitive
            experience designed for everyone on your team.
          </p>
        </div>

        {/* Our Team Section */}
        <div className="team__section pt-[65vh] flex flex-col w-full pl-[10rem]">
          <h1 className="text-[7vw] font-semibold ml-[5vw] text-white">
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
        <div className="team__section pt-[15rem] flex flex-col w-full pl-[15rem]">
          <h1 className="text-[7vw] w-[60%] leading-[95%] font-semibold text-white">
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

        <div className="team__section pt-[30vh] flex flex-col w-full pl-[15rem] justify-start">
          <h1 className="text-[7vw] w-[60%] leading-[95%] font-semibold text-white">
            <HeadingLine>Our partners </HeadingLine>
          </h1>

          <div className="flex items-start pb-[5rem] justify-start gap-[60px] mt-10">
            <div className="text-white gap-4">
              <FaGoogle className="text-white/50" size={100} />
            </div>
            <div className="text-white flex items-center gap-4">
              <FaFacebookF className="text-white/50" size={100} />
            </div>
            <div className="text-white flex items-center gap-4">
              <IoLogoGithub className="text-white/50" size={100} />
            </div>
            <div className="text-white flex items-center gap-4">
              <FaApple className="text-white/50" size={100} />
            </div>
            <div className="text-white gap-4">
              <FaGoogle className="text-white/50" size={100} />
            </div>
            <div className="text-white flex items-center gap-4">
              <FaFacebookF className="text-white/50" size={100} />
            </div>
            <div className="text-white flex items-center gap-4">
              <IoLogoGithub className="text-white/50" size={100} />
            </div>
            <div className="text-white flex items-center gap-4">
              <FaApple className="text-white/50" size={100} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
