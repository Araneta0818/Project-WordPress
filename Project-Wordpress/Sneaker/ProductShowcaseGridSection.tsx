import { JSX } from "react";

const products = [
  { name: "Air Force 1 '07", category: "Men's Shoes", price: "$90" },
  { name: "Air Max 90", category: "Men's Shoes", price: "$120" },
  { name: "Dunk Low", category: "Men's Shoes", price: "$100" },
  { name: "Air Jordan 1 High", category: "Men's Shoes", price: "$170" },
  {
    name: "React Infinity Run",
    category: "Men's Running Shoes",
    price: "$160",
  },
  { name: "Blazer Mid '77", category: "Men's Shoes", price: "$100" },
  { name: "Air Max 270", category: "Men's Shoes", price: "$150" },
  { name: "SB Dunk Low", category: "Skate Shoes", price: "$100" },
];

export const ProductShowcaseGridSection = (): JSX.Element => {
  return (
    <div className="h-[928px] px-20 py-12 border-0 border-none flex flex-col w-[1440px] items-start relative">
      <div className="flex flex-col max-w-screen-xl w-[1280px] h-[832px] items-start gap-12 px-8 py-0 relative border-0 border-none">
        <div className="flex flex-wrap w-[1216px] h-[744px] items-start gap-[32px_32px] relative border-0 border-none">
          {products.map((product, index) => (
            <div
              key={index}
              className="flex flex-col w-[280px] h-[356px] items-start gap-2 relative border-0 border-none"
            >
              <div className="relative w-[280px] h-64 bg-gray-100 rounded-lg border-0 border-none" />
              <div className="flex flex-col w-[280px] items-start px-0 py-0.5 relative flex-[0_0_auto] border-0 border-none">
                <div className="relative w-fit [font-family:'Inter-SemiBold',Helvetica] font-semibold text-gray-900 text-base tracking-[-0.50px] leading-6 whitespace-nowrap">
                  {product.name}
                </div>
              </div>
              <div className="flex flex-col w-[280px] items-start pt-px pb-0.5 px-0 relative flex-[0_0_auto] border-0 border-none">
                <div className="text-sm leading-5 whitespace-nowrap relative w-fit [font-family:'Inter-Regular',Helvetica] font-normal text-gray-600 tracking-[-0.50px]">
                  {product.category}
                </div>
              </div>
              <div className="flex flex-col w-[280px] items-start pt-[3px] pb-1 px-0 relative flex-[0_0_auto] mb-[-10.00px] border-0 border-none">
                <div className="relative w-fit [font-family:'Inter-Bold',Helvetica] font-bold text-black text-lg tracking-[-0.50px] leading-7 whitespace-nowrap">
                  {product.price}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex w-[1216px] h-10 items-start justify-center px-[425px] py-0 relative border-0 border-none">
          <div className="flex w-[367px] h-10 items-center gap-2 relative ml-[-0.50px] mr-[-0.50px] border-0 border-none">
            <div className="w-[34px] relative h-10 border-0 border-none" />
            <div className="w-[39px] bg-black rounded-lg relative h-10 border-0 border-none" />
            <div className="w-[42px] rounded-lg relative h-10 border-0 border-none" />
            <div className="w-[42px] rounded-lg relative h-10 border-0 border-none" />
            <div className="w-[42px] rounded-lg relative h-10 border-0 border-none" />
            <div className="w-[30px] h-6 px-2 py-0.5 flex flex-col items-start relative border-0 border-none">
              <div className="relative flex items-center w-fit mb-[-4.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-gray-500 text-base tracking-[-0.50px] leading-6 whitespace-nowrap">
                ...
              </div>
            </div>
            <div className="w-12 rounded-lg relative h-10 border-0 border-none" />
            <div className="w-[34px] relative h-10 border-0 border-none" />
          </div>
        </div>
      </div>
    </div>
  );
};
