
import React from "react";
import Wrapper from "@/components/wrapper";
import { GalleryVerticalEnd } from "lucide-react";
import ImageResizeSteps from "@/components/imageResizeSteps";

const SiteHeader = () => {
  return (
    <Wrapper
      as="header"
      className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#F4EFE6] py-5 bg-bg-yellow bg-sky-500/100 rounded-md"
    >
<div className="flex items-center gap-4 text-[#1C160C]">
  {/* Gradient Logo Box */}
  <div className="grid place-items-center size-10 rounded-xl bg-gradient-to-tr from-red-200 via-red-300 to-red-500 shadow-md">
    {/* <GalleryVerticalEnd className="size-6 text-red-900" /> */}
    <img src="/logo.png" alt="" />
  </div>

  {/* Title */}
  <h2 className="text-[#1C160C] text-lg font-bold leading-tight tracking-[-0.015em] ">
    Image Toolbox
  </h2>
</div>
 <div className="flex flex-1 justify-end gap-8">
  <div
  
  />
  <img src="/express.svg" alt="" />
</div>

    </Wrapper>
   
  );
};
export default SiteHeader;