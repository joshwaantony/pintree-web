"use client";
import React from "react";

export default function Section2() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2">
      {/* ---- Top Left Image ---- */}
      <div className="h-[920px] md:h-[960px]">
        <img
          src="/img1.svg" // replace with your image path
          alt="user feedback"
          className="w-full h-full object-cover"
        />
      </div>

      {/* ---- Top Right Text ---- */}
      <div className="flex flex-col justify-center items-start p-[55px] pt-[252px] bg-white">
        <p className="font-aeonik-regular text-[32px] text-[#000000]">Users</p>
        <h2 className="text-[64px] text-[#0C0C0C] font-aeonik-medium  mb-[4px]">
          Have a question or suggestion?
        </h2>
        <p className="font-aeonik-regular text-[24px] text-[#1A1A1A] leading-relaxed">
          We value your feedback — share your thoughts or ideas <br /> to help
          us make Pintree even better.
        </p>
        <button className="border border-[#1A1A1A] px-[94px] py-[12px] rounded-[4px] text-[#1A1A1A] text-[24px] font-aeonik-regular mt-[32px]">
          Let’s Connect
        </button>
      </div>

      {/* ---- Bottom Left Text ---- */}
      <div className="flex flex-col justify-center items-start  pt-[252px]  bg-white ">
    <div className="px-[220px]">
            <p className="text-[32px] font-aeonik-regular text-[#000000]">
          Contributors
        </p>
        <h2 className=" text-[#0C0C0C] font-aeonik-medium text-[64px] leading-[120%] ">
          For Professionals, Businesses..
        </h2>
    </div>
        <p className="text-[#1A1A1A] font-aeonik-regular text-[24px] leading-[140%] ps-[220px] pe-[85px]">
          Explore better ways to grow, connect, and collaborate — <br /> our team is
          here to help you make the most of Pintree.
        </p>
        <button className="mt-[33px] border border-[#1A1A1A] w-[336px] h-[64px] text-[24px] text-[#1A1A1A] font-aeonik-regular leading-[140%] ms-[220px] ">
          Let’s Connect
        </button>
      </div>

      {/* ---- Bottom Right Image ---- */}
      <div className="h-[960px] md:h-[920px]">
        <img
          src="/img2.svg" // replace with your image path
          alt="contributors help"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
