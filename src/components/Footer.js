import React from "react";

function Footer() {
  return (
    <div className="w-full flex items-center justify-between px-[240px] pb-[90px] pt-[57px]  bg-white border border-t border-[#AAAAAA]">
      <img src="/pintree.svg" alt="" />

      <div className="flex justify-center items-center gap-[96px]">
        <h1 className=" text-[20px] text-[#333333] font-aeonik-regular cursor-pointer">
        Terms of Service
        </h1>
        <h1 className=" text-[#333333] font-aeonik-regular text-[20px] cursor-pointer">
          Privacy
        </h1>
        <h1 className=" text-[#333333] font-aeonik-regular text-[20px]  cursor-pointer">
          Community Guidelines
        </h1>
      </div>
      <div className="flex justify-center items-center gap-[10px] ">
        <img src="/@.svg" alt="" />
        <div className="text-[#333333] font-aeonik-regular text-[20px]  cursor-pointer">
          2025  Pintree
        </div>
      </div>
    </div>
  );
}

export default Footer;
