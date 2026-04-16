import NRemovebgPreview1 from "./642235749-2102193870631617-5270693541670832732-n-removebg-preview-1.png";
import image from "./image.svg";
import image7 from "./image-7.png";
import line1 from "./line-1.svg";
import rectangle6 from "./rectangle-6.png";
import rectangle8 from "./rectangle-8.png";
import rectangle9 from "./rectangle-9.png";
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

const navLinks = [
  { label: "Men", left: "left-0" },
  { label: "Women", left: "left-[110px]" },
  { label: "Brands", left: "left-[234px]" },
  { label: "New Drops", left: "left-[374px]" },
  { label: "Sale", left: "left-[500px]" },
];

const brandImages = [
  { src: rectangle6, alt: "Rectangle" },
  { src: rectangle8, alt: "Rectangle" },
  { src: rectangle9, alt: "Rectangle" },
];

const brandPositions = ["left-[150px]", "left-[361px]", "left-[573px]"];

const _featureItems = [
  {
    label: "Free Shipping",
    labelLeft: "left-[159px]",
    iconLeft: "left-[121px]",
    iconVec1: vector5,
    iconVec2: vector6,
    type: "double",
    iconWrapClass: "w-[75.00%] h-[58.46%] top-[20.83%] left-[12.50%]",
    vec1Class: "absolute w-[102.67%] h-[103.42%] top-[-3.42%] left-[-2.67%]",
    vec2Class: "absolute w-[86.00%] h-[32.15%] top-[67.85%] left-[14.00%]",
    containerClass: "absolute top-[717px] left-[121px] w-8 h-8 aspect-[1]",
  },
  {
    label: "Easy Returns",
    labelLeft: "left-[365px]",
    iconLeft: "left-[324px]",
    iconVec1: vector7,
    type: "single",
    containerClass:
      "absolute top-[717px] left-[324px] w-[30px] h-[30px] flex aspect-[1]",
  },
  {
    label: "Secure Payment",
    labelLeft: "left-[574px]",
    iconLeft: "left-[530px]",
    iconVec1: vector8,
    iconVec2: vector9,
    type: "double",
    iconWrapClass: "w-[83.33%] h-[75.00%] top-[12.50%] left-[8.33%]",
    vec1Class: "absolute w-[103.75%] h-[104.17%] top-[-4.17%] left-[-3.75%]",
    vec2Class: "absolute w-[83.75%] h-[81.94%] top-[18.06%] left-[16.25%]",
    containerClass: "absolute top-[716px] left-[530px] w-8 h-8 aspect-[1]",
  },
];

export const Home = (): JSX.Element => {
  return (
    <div className="bg-white overflow-hidden w-full min-w-[1920px] h-[1115px] relative">
      <div className="absolute top-0 left-0 w-[1920px] h-[1134px] bg-[linear-gradient(180deg,rgba(115,115,115,1)_0%,rgba(218,218,218,1)_79%)]" />
      {/* Navigation */}
      <nav className="absolute top-[59px] left-[586px] w-[711px] h-[53px]">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href="#"
            className={`${link.left} tracking-[0.40px] absolute top-0 w-[200px] [-webkit-text-stroke:0.5px_#ffffff] [font-family:'Sans_Serif_Collection-Regular',Helvetica] font-normal text-white text-xl text-center leading-[normal] no-underline`}
          >
            {link.label}
          </a>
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
          src={vector3}
        />
        <img
          className="absolute w-[102.80%] h-[102.72%] top-[-2.72%] left-[-2.80%]"
          alt="Vector"
          src={vector4}
        />
      </div>
      {/* Shop Now Button */}
      <div className="absolute top-[611px] left-[133px] w-[249px] h-[60px]">
        <div className="absolute top-0 left-0 w-[247px] h-[60px] bg-[#eb713d] rounded-md border border-solid border-black backdrop-blur-[25px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(25px)_brightness(100%)]" />
        <button className="absolute top-5 left-[77px] w-[93px] [font-family:'Lexend-Medium',Helvetica] font-medium text-white text-xl text-center tracking-[-1.00px] leading-[20.2px] cursor-pointer">
          Shop now
        </button>
      </div>
      {/* Empty text placeholder */}
      <div className="absolute top-[209px] left-[1078px] [font-family:'Port_Lligat_Sans-Regular',Helvetica] font-normal text-white text-2xl text-justify tracking-[-1.20px] leading-[25.7px] whitespace-nowrap">
        {""}
      </div>
      {/* BIG */}
      <h1 className="absolute top-[230px] left-[125px] w-[358px] [font-family:'Lexend-Bold',Helvetica] font-bold text-black text-[150px] tracking-[-7.50px] leading-[151.4px] whitespace-nowrap m-0">
        BIG
      </h1>
      {/* BIGGER STEALS */}
      <h1 className="absolute top-[362px] left-[117px] w-[1366px] [font-family:'Lexend-Bold',Helvetica] font-bold text-white text-[150px] tracking-[-7.50px] leading-[151.4px] whitespace-nowrap m-0">
        BIGGER STEALS
      </h1>
      {/* DEALS */}
      <h1 className="absolute top-[230px] left-[443px] w-[632px] [font-family:'Lexend-Bold',Helvetica] font-bold text-black text-[150px] tracking-[-7.50px] leading-[151.4px] m-0">
        DEALS
      </h1>
      {/* Line */}
      <img
        className="absolute top-[102px] left-[660px] w-[54px] h-px object-cover"
        alt="Line"
        src={line1}
      />
      {/* Subtitle */}
      <div className="absolute top-[524px] left-[134px] w-[611px] h-[59px] flex">
        <p className="flex-1 w-[611px] [font-family:'Port_Lligat_Sans-Regular',Helvetica] font-normal text-black text-2xl text-justify tracking-[-1.20px] leading-[25.7px]">
          Save up&nbsp;&nbsp;to 40%&nbsp;&nbsp;on select styles limited time
          only
        </p>
      </div>
      {/* Brand Images */}
      {brandImages.map((brand, index) => (
        <img
          key={index}
          className={`absolute top-[928px] ${brandPositions[index]} ${index === 2 ? "w-[163px]" : "w-[162px]"} h-[101px]`}
          alt={brand.alt}
          src={brand.src}
        />
      ))}

      {/* Shop by Brand Label */}
      <div className="absolute top-[872px] left-[153px] w-[236px] [font-family:'Lexend-Medium',Helvetica] font-medium text-black text-3xl tracking-[-1.50px] leading-[30.3px] whitespace-nowrap">
        Shop by Brand
      </div>
      {/* Feature Labels */}
      <div className="absolute top-[723px] left-[159px] [font-family:'Lexend-Medium',Helvetica] font-medium text-[#ff601dab] text-xl tracking-[-1.00px] leading-[20.2px] whitespace-nowrap">
        Free Shipping
      </div>
      <div className="absolute top-[723px] left-[365px] [font-family:'Lexend-Medium',Helvetica] font-medium text-[#ff601dab] text-xl tracking-[-1.00px] leading-[20.2px] whitespace-nowrap">
        Easy Returns
      </div>
      <div className="absolute top-[722px] left-[574px] [font-family:'Lexend-Medium',Helvetica] font-medium text-[#ff601dab] text-xl tracking-[-1.00px] leading-[20.2px] whitespace-nowrap">
        Secure Payment
      </div>
      {/* Free Shipping Icon */}
      <div className="absolute top-[717px] left-[121px] w-8 h-8 aspect-[1]">
        <div className="relative w-[75.00%] h-[58.46%] top-[20.83%] left-[12.50%]">
          <img
            className="absolute w-[102.67%] h-[103.42%] top-[-3.42%] left-[-2.67%]"
            alt="Vector"
            src={vector5}
          />
          <img
            className="absolute w-[86.00%] h-[32.15%] top-[67.85%] left-[14.00%]"
            alt="Vector"
            src={vector6}
          />
        </div>
      </div>
      {/* Easy Returns Icon */}
      <div className="absolute top-[717px] left-[324px] w-[30px] h-[30px] flex aspect-[1]">
        <img className="flex-1 w-[27.83px]" alt="Vector" src={vector7} />
      </div>
      {/* Secure Payment Icon */}
      <div className="absolute top-[716px] left-[530px] w-8 h-8 aspect-[1]">
        <div className="relative w-[83.33%] h-[75.00%] top-[12.50%] left-[8.33%]">
          <img
            className="absolute w-[103.75%] h-[104.17%] top-[-4.17%] left-[-3.75%]"
            alt="Vector"
            src={vector8}
          />
          <img
            className="absolute w-[83.75%] h-[81.94%] top-[18.06%] left-[16.25%]"
            alt="Vector"
            src={vector9}
          />
        </div>
      </div>
      {/* User/Account Icon */}
      <div className="absolute top-[72px] left-[1800px] w-[27px] h-[27px] aspect-[1]">
        <div className="relative w-[66.67%] h-[83.33%] top-[8.33%] left-[16.67%]">
          <img
            className="absolute w-[80.56%] h-[104.44%] top-[-4.44%] left-[19.44%]"
            alt="Vector"
            src={vector10}
          />
          <img
            className="absolute w-[105.56%] h-[49.44%] top-[50.56%] left-[-5.56%]"
            alt="Vector"
            src={vector11}
          />
        </div>
      </div>
      {/* Hero Image */}
      <img
        className="absolute top-0 left-[1119px] w-[801px] h-[1115px] aspect-[0.56] object-cover"
        alt="Image"
        src={image7}
      />
    </div>
  );
};
