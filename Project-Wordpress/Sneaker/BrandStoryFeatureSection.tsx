export const BrandStorySection = (): JSX.Element => {
  const images = [
    { src: "/img.png", alt: "Nike sneaker 1" },
    { src: "/image.png", alt: "Nike sneaker 2" },
    { src: "/img-2.png", alt: "Nike sneaker 3" },
    { src: "/img-3.png", alt: "Nike sneaker 4" },
  ];

  return (
    <section className="h-[688px] px-20 py-16 bg-gray-50 flex flex-col w-[1440px] items-start relative border-0 border-none">
      <div className="flex flex-col max-w-screen-xl w-[1280px] h-[560px] items-start px-8 py-0 relative border-0 border-none">
        <div className="flex w-[1216px] h-[560px] items-center gap-12 relative border-0 border-none">
          <div className="flex flex-col w-[584px] h-[432px] items-start gap-6 relative border-0 border-none">
            <div className="flex flex-col w-[584px] items-start relative flex-[0_0_auto] border-0 border-none">
              <h2 className="relative w-fit [font-family:'Inter-Bold',Helvetica] font-bold text-gray-900 text-4xl tracking-[-0.50px] leading-10 whitespace-nowrap">
                The Legacy of Innovation
              </h2>
            </div>
            <div className="flex flex-col w-[584px] items-start gap-[7px] pt-[3px] pb-1 px-0 relative flex-[0_0_auto] border-0 border-none">
              <p className="text-lg leading-7 relative w-fit [font-family:'Inter-Regular',Helvetica] font-normal text-gray-600 tracking-[-0.50px]">
                Since 1964, Nike has been at the forefront of athletic
                innovation, <br />
                creating footwear that doesn't just look good but performs
                at the <br />
                highest level. From the revolutionary Air cushioning technology
                to <br />
                the iconic designs that have shaped sneaker culture, Nike
                continues <br />
                to inspire athletes and style enthusiasts worldwide.
              </p>
            </div>
            <div className="flex flex-col w-[584px] items-start gap-[7px] pt-[3px] pb-1 px-0 relative flex-[0_0_auto] border-0 border-none">
              <p className="text-lg leading-7 relative w-fit [font-family:'Inter-Regular',Helvetica] font-normal text-gray-600 tracking-[-0.50px]">
                Every Nike sneaker tells a story of dedication, craftsmanship,
                and <br />
                the relentless pursuit of excellence. Whether you&#39;re hitting
                the court, <br />
                the track, or the streets, Nike delivers the performance and
                style you <br />
                need to elevate your game.
              </p>
            </div>
            <div className="relative w-[584px] h-[60px] mb-[-6.00px] border-0 border-none" />
          </div>
          <div className="flex flex-wrap w-[584px] h-[560px] items-start gap-[16px_16px] relative border-0 border-none">
            {images.map((image, index) => (
              <div
                key={index}
                className="relative w-[284px] h-64 rounded-lg border-0 border-none bg-cover bg-[50%_50%]"
                style={{ backgroundImage: `url(${image.src})` }}
                role="img"
                aria-label={image.alt}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
