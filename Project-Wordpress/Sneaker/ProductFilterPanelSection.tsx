export const ProductFilterPanelSection = (): JSX.Element => {
  return (
    <div className="h-[102px] pt-8 pb-[33px] px-20 bg-white border-b [border-bottom-style:solid] border flex flex-col w-[1440px] items-start relative">
      <div className="flex flex-col max-w-screen-xl w-[1280px] h-[37px] items-start px-8 py-0 relative border-0 border-none">
        <div className="flex flex-wrap w-[1216px] h-[37px] items-center justify-between gap-[16px_16px] relative border-0 border-none">
          <div className="flex w-[237px] h-7 items-center gap-6 relative border-0 border-none">
            <div className="flex flex-col w-[125px] h-7 items-start pt-[3px] pb-1 px-0 relative border-0 border-none">
              <div className="mb-[-7.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-gray-900 text-lg leading-7 relative w-fit tracking-[-0.50px] whitespace-nowrap">
                Nike Sneakers
              </div>
            </div>
            <div className="w-[88px] h-5 pt-px pb-0.5 px-0 flex flex-col items-start relative border-0 border-none">
              <div className="relative flex items-center w-fit mb-[-3.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-gray-500 text-sm tracking-[-0.50px] leading-5 whitespace-nowrap">
                247 products
              </div>
            </div>
          </div>
          <div className="flex w-[613px] h-[37px] items-center gap-4 relative border-0 border-none">
            <div className="relative w-[212px] h-[37px] border-0 border-none" />
            <div className="relative w-[142px] h-[37px] border-0 border-none" />
            <div className="relative w-[227px] h-[37px] border-0 border-none" />
          </div>
        </div>
      </div>
    </div>
  );
};
