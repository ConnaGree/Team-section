"use client";

import { gsap } from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { image1, image2, image3, image4, image5 } from "../../../public";

export default function Slogan() {
  const membersRef = useRef([]);
  membersRef.current = []; // Reset on each render

  const addToRefs = (el) => {
    if (el && !membersRef.current.includes(el)) {
      membersRef.current.push(el);
    }
  };

  useEffect(() => {
    gsap.fromTo(
      membersRef.current,
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out",
      }
    );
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
    <div className="h-auto px-[3rem] overflow-x-hidden pt-[5rem] bg-gradient-to-r from-[rgb(22,49,92)] to-[rgb(39,86,168)]">
      <div className="header__section">
        <h1 className="text-[138px] leading-[100%] w-[70%] font-semibold text-white">
          We Make a Difference.
        </h1>

        <p className="text-white w-[40%] mt-[2rem]">
          Model, plan, and align your business with a modern, intuitive
          experience designed for everyone on your team.
        </p>
      </div>

      <div className="team__section  pt-[20rem] flex flex-col w-full pl-[5rem]">
        <h1 className="text-[98px] font-semibold text-white">Our Team</h1>

        <div className="flex  gap-0">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              ref={addToRefs}
              className={`flex flex-col  transition-all duration-500 ${sizes[idx]}`}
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
              <h2 className="font-bold text-center hidden lg:block text-lg mt-3 team text-white">
                {member.name}
              </h2>
              <p className="text-sm text-center hidden lg:block text-white">
                {member.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="team__section  pt-[20rem] flex flex-col w-full pl-[5rem]">
        <h1 className="text-[98px] font-semibold text-white">Our Team</h1>

        <div className="flex  gap-0">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              ref={addToRefs}
              className={`flex flex-col  transition-all duration-500 ${sizes[idx]}`}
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
              <h2 className="font-bold text-center hidden lg:block text-lg mt-3 team text-white">
                {member.name}
              </h2>
              <p className="text-sm text-center hidden lg:block text-white">
                {member.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
