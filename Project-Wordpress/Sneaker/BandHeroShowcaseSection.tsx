export const BrandHeroBannerSection = (): JSX.Element => {
  return (
    <div className="h-[400px] pt-0 pb-[228px] px-20 bg-black flex flex-col w-[1440px] items-start relative border-0 border-none">
      <div className="absolute w-full h-full top-0 left-0 border-0 border-none opacity-30" />
      <div className="flex max-w-screen-xl w-[1280px] h-[172px] items-center pl-8 pr-[576px] py-0 relative border-0 border-none">
        <div className="flex flex-col w-[672px] h-[172px] items-start gap-6 relative border-0 border-none">
          <div className="flex w-[672px] h-16 items-center gap-4 pl-0 pr-[450px] py-0 relative border-0 border-none">
            <div className="relative w-16 h-16 border-0 border-none bg-[url(/img-4.png)] bg-cover bg-[50%_50%]" />
            <div className="flex flex-col w-[142px] h-[60px] items-start relative border-0 border-none">
              <div className="[font-family:'Inter-Bold',Helvetica] font-bold text-white text-6xl leading-[60px] relative w-fit tracking-[-0.50px] whitespace-nowrap">
                NIKE
              </div>
            </div>
          </div>
          <div className="flex flex-col max-w-2xl w-[672px] items-start gap-1 px-0 py-0.5 relative flex-[0_0_auto] mb-[-4.00px] border-0 border-none">
            <p className="relative w-fit [font-family:'Inter-Regular',Helvetica] font-normal text-gray-300 text-xl tracking-[-0.50px] leading-7">
              Just Do It. Discover the latest Nike sneakers, from classic Air
              Force 1s <br />
              to cutting-edge innovations that push the boundaries of
              performance <br />
              and style.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
