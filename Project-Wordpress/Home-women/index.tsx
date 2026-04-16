import { useState } from "react";
import NRemovebgPreview1 from "./642235749-2102193870631617-5270693541670832732-n-removebg-preview-1.png";
import image from "./image.svg";
import line1 from "./line-1.svg";
import rectangle10 from "./rectangle-10.png";
import rectangle11 from "./rectangle-11.png";
import rectangle12 from "./rectangle-12.png";
import shoes from "./shoes.png";
import vector from "./vector.svg";
import vector2 from "./vector-2.svg";
import vector3 from "./vector-3.svg";
import vector4 from "./vector-4.svg";
import vector5 from "./vector-5.svg";
import vector6 from "./vector-6.svg";
import vector7 from "./vector-7.svg";
import vector8 from "./vector-8.svg";
import vector9 from "./vector-9.svg";
import vector10 from "./vector-10.svg";
import vector11 from "./vector-11.svg";

const navItems = [
  { label: "Men", left: "left-0" },
  { label: "Women", left: "left-[110px]" },
  { label: "Brands", left: "left-[234px]" },
  { label: "New Drops", left: "left-[374px]" },
  { label: "Sale", left: "left-[500px]" },
];

const brandImages = [
  {
    src: rectangle10,
    alt: "Rectangle",
    width: "w-[162px]",
    height: "h-[101px]",
  },
  {
    src: rectangle11,
    alt: "Rectangle",
    width: "w-[162px]",
    height: "h-[101px]",
  },
  {
    src: rectangle12,
    alt: "Rectangle",
    width: "w-[163px]",
    height: "h-[101px]",
  },
];

export const Home = (): JSX.Element => {
  const [_activeNav, setActiveNav] = useState<string>("Men");

  return (
    <div className="bg-white overflow-hidden w-full min-w-[1920px] h-[1115px] relative">
      <div className="absolute top-[-862px] left-[846px] w-[1947px] h-[2022px] rotate-[-31.99deg] shadow-[0px_27px_26.4px_-8px_#00000080] bg-[linear-gradient(180deg,rgba(60,60,60,1)_55%,rgba(224,222,207,1)_100%)]" />
      {/* Navigation */}
      <nav className="absolute top-[59px] left-[586px] w-[711px] h-[53px]">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => setActiveNav(item.label)}
            className={`${item.left} tracking-[0.40px] absolute top-0 w-[200px] [-webkit-text-stroke:0.5px_#ffffff] [font-family:'Sans_Serif_Collection-Regular',Helvetica] font-normal text-white text-xl text-center leading-[normal] cursor-pointer bg-transparent border-0 outline-none`}
          >
            {item.label}
          </button>
        ))}
      </nav>
      {/* Search Bar */}
      <div className="absolute top-[52px] left-[1327px] w-[430px] h-[60px]">
        <div className="absolute top-0 left-0 w-[378px] h-[60px] bg-white rounded-[74px] border border-solid border-black" />
        <img
          className="absolute w-[6.19%] h-[65.72%] top-[34.28%] left-[93.81%]"
          alt="Vector"
          src={vector}
        />
      </div>
      {/* Logo */}
      <img
        className="absolute top-0 left-0 w-[480px] h-[332px] aspect-[1] object-cover"
        alt="Element"
        src={NRemovebgPreview1}
      />
      {/* Cart Icon */}
      <div className="h-0 top-[6.66%] left-[92.07%] absolute w-0">
        <img
          className="absolute w-[73.42%] h-[18.58%] top-[81.42%] left-[26.58%]"
          alt="Vector"
          src={image}
        />
        <img
          className="absolute w-[103.42%] h-[103.58%] top-[-3.58%] left-[-3.42%]"
          alt="Vector"
          src={vector2}
        />
      </div>
      {/* User Icon */}
      <div className="h-[2.47%] top-[34.17%] left-[84.22%] absolute w-0">
        <img
          className="absolute w-[72.80%] h-[17.72%] top-[82.28%] left-[27.20%]"
          alt="Vector"
          src={vector5}
        />
        <img
          className="absolute w-[102.80%] h-[102.72%] top-[-2.72%] left-[-2.80%]"
          alt="Vector"
          src={vector6}
        />
      </div>
      {/* Browse Collection Button */}
      <div className="absolute top-[611px] left-[133px] w-[249px] h-[60px]">
        <div className="absolute top-0 left-0 w-[247px] h-[60px] bg-[#e0decf] rounded-md border border-solid border-black backdrop-blur-[25px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(25px)_brightness(100%)]" />
        <button className="absolute top-5 left-10 w-[168px] [font-family:'Lexend-Medium',Helvetica] font-medium text-black text-xl tracking-[-1.00px] leading-[20.2px] bg-transparent border-0 outline-none cursor-pointer">
          Browse Collection
        </button>
      </div>
      {/* Subtitle text */}
      <div className="absolute top-[209px] left-[1078px] [font-family:'Port_Lligat_Sans-Regular',Helvetica] font-normal text-white text-2xl text-justify tracking-[-1.20px] leading-[25.7px] whitespace-nowrap">
        {""}
      </div>
      {/* New text */}
      <div className="absolute top-[314px] left-[110px] w-[358px] [font-family:'Lexend-Bold',Helvetica] font-bold text-black text-[150px] tracking-[-7.50px] leading-[151.4px] whitespace-nowrap">
        New
      </div>
      {/* Balance text - blue */}
      <div className="text-[#2c5db7] absolute top-[314px] left-[428px] w-[632px] [font-family:'Lexend-Bold',Helvetica] font-bold text-[150px] tracking-[-7.50px] leading-[151.4px]">
        Balance
      </div>
      {/* Balance text - transparent overlay */}
      <p className="text-transparent absolute top-[314px] left-[428px] w-[632px] [font-family:'Lexend-Bold',Helvetica] font-bold text-[150px] tracking-[-7.50px] leading-[151.4px]">
        <span className="text-black tracking-[-11.25px]">Bala</span>
        <span className="text-[#e0decf] tracking-[-11.25px]">nce</span>
      </p>
      {/* Balance text - gradient overlay */}
      <div className="absolute top-[314px] left-[421px] w-[632px] [background:conic-gradient(from_170deg_at_62%_87%,rgba(0,0,0,1)_0%,rgba(224,222,207,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Lexend-Bold',Helvetica] font-bold text-transparent text-[150px] tracking-[-7.50px] leading-[151.4px]">
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;n
      </div>
      {/* Shoes Image */}
      <img
        className="absolute top-0 left-[660px] w-[1260px] h-[1115px] aspect-[1]"
        alt="Shoes"
        src={shoes}
      />
      {/* Line */}
      <img
        className="absolute top-[102px] left-[660px] w-[54px] h-px object-cover"
        alt="Line"
        src={line1}
      />
      {/* Description */}
      <div className="absolute top-[485px] left-[133px] w-[611px] h-[156px] flex">
        <p className="flex-1 w-[611px] [font-family:'Port_Lligat_Sans-Regular',Helvetica] font-normal text-black text-2xl text-justify tracking-[-1.20px] leading-[25.7px]">
          A 2000s running-inspired sneaker combining a sleek &apos;70s
          silhouette with modern leather and mesh details for a fresh, everyday
          style.
        </p>
      </div>
      {/* Shop by Brand */}
      <div className="absolute top-[872px] left-[153px] w-[236px] [font-family:'Lexend-Medium',Helvetica] font-medium text-black text-3xl tracking-[-1.50px] leading-[30.3px] whitespace-nowrap">
        Shop by Brand
      </div>
      {/* Free Shipping */}
      <div className="absolute top-[722px] left-[159px] [font-family:'Lexend-Medium',Helvetica] font-medium text-[#ff601dab] text-xl tracking-[-1.00px] leading-[20.2px] whitespace-nowrap">
        Free Shipping
      </div>
      {/* Easy Returns */}
      <div className="absolute top-[722px] left-[365px] [font-family:'Lexend-Medium',Helvetica] font-medium text-[#ff601dab] text-xl tracking-[-1.00px] leading-[20.2px] whitespace-nowrap">
        Easy Returns
      </div>
      {/* Secure Payment */}
      <div className="absolute top-[722px] left-[574px] [font-family:'Lexend-Medium',Helvetica] font-medium text-[#ff601dab] text-xl tracking-[-1.00px] leading-[20.2px] whitespace-nowrap">
        Secure Payment
      </div>
      {/* Profile Icon */}
      <div className="absolute top-[72px] left-[1800px] w-[27px] h-[27px] aspect-[1]">
        <div className="relative w-[66.67%] h-[83.33%] top-[8.33%] left-[16.67%]">
          <img
            className="absolute w-[80.56%] h-[104.44%] top-[-4.44%] left-[19.44%]"
            alt="Vector"
            src={vector3}
          />
          <img
            className="absolute w-[105.56%] h-[49.44%] top-[50.56%] left-[-5.56%]"
            alt="Vector"
            src={vector4}
          />
        </div>
      </div>
      {/* Brand Images */}
      <div className="absolute top-[929px] left-[145px] w-[577px] h-[101px] flex gap-[45px]">
        {brandImages.map((brand, index) => (
          <img
            key={index}
            className={`${brand.width} ${brand.height}`}
            alt={brand.alt}
            src={brand.src}
          />
        ))}
      </div>
      {/* Shipping Icon */}
      <div className="absolute top-[716px] left-[120px] w-8 h-8 aspect-[1]">
        <div className="relative w-[75.00%] h-[58.46%] top-[20.83%] left-[12.50%]">
          <img
            className="absolute w-[102.67%] h-[103.42%] top-[-3.42%] left-[-2.67%]"
            alt="Vector"
            src={vector9}
          />
          <img
            className="absolute w-[86.00%] h-[32.15%] top-[67.85%] left-[14.00%]"
            alt="Vector"
            src={vector10}
          />
        </div>
      </div>
      {/* Returns Icon */}
      <div className="absolute top-[717px] left-[324px] w-[30px] h-[30px] flex aspect-[1]">
        <img className="flex-1 w-[27.83px]" alt="Vector" src={vector11} />
      </div>
      {/* Payment Icon */}
      <div className="absolute top-[716px] left-[530px] w-8 h-8 aspect-[1]">
        <div className="relative w-[83.33%] h-[75.00%] top-[12.50%] left-[8.33%]">
          <img
            className="absolute w-[103.75%] h-[104.17%] top-[-4.17%] left-[-3.75%]"
            alt="Vector"
            src={vector7}
          />
          <img
            className="absolute w-[83.75%] h-[81.94%] top-[18.06%] left-[16.25%]"
            alt="Vector"
            src={vector8}
          />
        </div>
      </div>
    </div>
  );
};
