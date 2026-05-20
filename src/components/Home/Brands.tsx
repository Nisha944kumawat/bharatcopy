"use client";

import Image from "next/image";

const brands = [
  {
    id: 1,
    image: "/brand1.png",
    name: "Negi",
  },

  {
    id: 2,
    image: "/brand2.png",
    name: "Hawamahal",
  },

  {
    id: 3,
    image: "/brand3.png",
    name: "Tiago",
  },

  {
    id: 4,
    image: "/brand4.png",
    name: "Yuvraj",
  },
];

export default function Brands() {
  return (
    <section
      className="
        w-full
        bg-[#ffffff]
        py-8
        sm:py-10
        md:py-12
        overflow-hidden
      "
    >
      {/* HEADING */}
      <div
        className="
          text-center
          px-4
          mb-8
        "
      >
        <h2
          className="
            text-3xl
            sm:text-4xl
            md:text-5xl
            font-black
            text-[#A92683]
            mb-3
          "
        >
          Our Brands
        </h2>

        <p
          className="
            text-[14px]
            sm:text-[18px]
            text-[#777]
            max-w-[800px]
            mx-auto
            leading-relaxed
          "
        >
          We take pride in our portfolio of widely
          respected and trademark-certified brands.
        </p>
      </div>

      {/* BRANDS GRID */}
      <div
        className="
          max-w-[1400px]
          mx-auto
          px-5
          sm:px-6
          lg:px-10
          grid
          grid-cols-2
          md:grid-cols-4
          gap-5
          sm:gap-6
        "
      >
        {brands.map((brand) => (
          <div
            key={brand.id}
            className="
              bg-gray-100
              rounded-[24px]
              shadow-sm
              hover:shadow-xl
              transition-all
              duration-300
              py-5
              px-3
              flex
              flex-col
              items-center
              justify-center
              border
              border-[#A92683]
              group
            "
          >
            {/* CIRCLE LOGO */}
            <div
              className="
                w-[100px]
                h-[100px]
                sm:w-[120px]
                sm:h-[120px]
                md:w-[130px]
                md:h-[130px]
                rounded-full
                bg-gray-50
                border
                border-[#ececec]
                shadow-md
                flex
                items-center
                justify-center
                overflow-hidden
                mb-3
                group-hover:scale-105
                transition-all
                duration-300
              "
            >
              <Image
                src={brand.image}
                alt={brand.name}
                width={120}
                height={120}
                className="
                  object-contain
                  w-[75%]
                  h-[75%]
                "
              />
            </div>

            {/* BRAND NAME */}
            <h3
              className="
                text-[18px]
                sm:text-[20px]
                font-bold
                text-[#A92683]
                text-center
              "
            >
              {brand.name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}