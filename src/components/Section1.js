"use client";
import React from "react";

export default function Section1() {
  return (
    <section className="flex flex-col items-center justify-center text-center px-[499px] bg-white pt-[227px]">
      <p className="text-[32px] font-aeonik-medium text-[#333333] ">
        Get in touch with Pintree
      </p>

      <h1 className="text-[64px] font-aeonik-medium leading-snug text-[#1A1A1A] mb-[7px]">
        Got a{" "}
        <div className="inline bg-[#DCF4C6] pt-0 pb-3 px-2  ">question,</div> need{" "}
        <span className="bg-[#C6F4F0] pb-3 px-2  ">support,</span> <br />
        or just want to <span className="bg-[#D5C6F4] pb-3 px-2  ">say hi?</span>
        <br />
        <span className=" block">We’re here to help</span>
      </h1>
     



      <p className="font-aeonik-regular text-[24px] text-[#1A1A1A] pb-[239px]">
       Whether you’re a user, creator, business, or any professional account holder <br /> — feel free to reach out, and we’ll get back to you soon.
      </p>
    </section>
  );
}
