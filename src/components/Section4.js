"use client";
import React from "react";

export default function Section4() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-32 px-[612px] bg-white">
      <p className="text-[#000000] leading-[140%] text-[32px] md:text-lg mt-[252px] font-aeonik-regular">
        Career
      </p>

      <h2 className="text-[64px]  font-aeonik-medium text-[#0C0C0C] mt-[13px] leading-tight">
        Be Part of What’s Next
      </h2>

      <p className="mt-[11px] text-[#1A1A1A] leading-[140%] text-[24px] font-aeonik-regular">
        Join us in shaping the future of social connection. <br />
        Explore roles that inspire and make an impact.
      </p>

      <button className="mt-[33px] w-[336px] h-[64px] border border-[#1A1A1A] rounded-[4px] text-[#1A1A1A] text-[24px] font-aeonik-regular mb-[352px]">
        View Open Positions
      </button>
    </section>
  );
}
