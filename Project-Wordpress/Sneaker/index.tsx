import { BrandHeroBannerSection } from "./BrandHeroBannerSection";
import { BrandStorySection } from "./BrandStorySection";
import container from "./container.svg";
import header from "./header.svg";
import { ProductFilterPanelSection } from "./ProductFilterPanelSection";
import { ProductShowcaseGridSection } from "./ProductShowcaseGridSection";

export const Frame = (): JSX.Element => {
  return (
    <div className="inline-flex flex-col items-start relative bg-white border-2 border-solid border-[#ced4da]">
      <div className="flex flex-col w-[1440px] h-[2560px] items-start relative bg-white border-0 border-none">
        <img
          className="relative w-[1440px] h-[65px]"
          alt="Header"
          src={header}
        />
        <BrandHeroBannerSection />
        <BrandStorySection />
        <ProductFilterPanelSection />
        <ProductShowcaseGridSection />
        <footer className="flex flex-col w-[1440px] h-[377px] items-start px-20 py-12 relative bg-gray-900 border-0 border-none">
          <div className="flex flex-col max-w-screen-xl w-[1280px] h-[281px] items-start gap-8 px-8 py-0 relative border-0 border-none">
            <img
              className="relative w-[1216px] h-48"
              alt="Container"
              src={container}
            />
            <div className="flex flex-col w-[1216px] h-[57px] items-center pt-[33px] pb-0 px-0 relative border-t [border-top-style:solid] border-gray-800">
              <div className="flex flex-col w-[1216px] items-center px-0 py-0.5 relative flex-[0_0_auto] mb-[-4.00px] border-0 border-none">
                <p className="relative w-fit [font-family:'Inter-Regular',Helvetica] font-normal text-gray-400 text-base text-center tracking-[-0.50px] leading-6 whitespace-nowrap">
                  © 2024 SNEAKR. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
