"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const products = [
  {
    id: 1,
    image: "/p1.png",
    title:
      "Write your goals, capture your ideas, and create your success story with Yuvraj notebooks.",
  },

  {
    id: 2,
    image: "/p3.png",
    title:
      "A perfect notebook for creative minds, combining stylish design with premium quality pages.",
  },

  {
    id: 3,
    image: "/p5.png",
    title:
      "Designed for smooth writing and powerful ideas, Tiago notebooks make every page worth writing on.",
  },

  {
    id: 4,
    image: "/p7.png",
    title:
      "Built with strong binding and fine paper quality to support students, offices, and everyday learning.",
  },

  {
    id: 5,
    image: "/p2.png",
    title:
      "From classroom notes to big dreams, Yuvraj notebooks help you write your journey with confidence.",
  },

  {
    id: 6,
    image: "/p4.png",
    title:
      "Crafted for students and professionals who want style, comfort, and durability in every notebook.",
  },

  {
    id: 7,
    image: "/p6.png",
    title:
      "Experience premium paper quality and effortless writing that keeps your thoughts clear and organized every day.",
  },

  {
    id: 8,
    image: "/p8.png",
    title:
      "Reliable notebooks with strong binding and smooth pages made to handle every subject and every idea.",
  },
];

export default function Product() {
  const scrollRef =
    useRef<HTMLDivElement>(null);

  // MOBILE AUTO SCROLL
  useEffect(() => {
    const container =
      scrollRef.current;

    if (!container) return;

    const autoScroll =
      setInterval(() => {
        container.scrollBy({
          left: 300,
          behavior: "smooth",
        });

        if (
          container.scrollLeft +
            container.clientWidth >=
          container.scrollWidth - 10
        ) {
          container.scrollTo({
            left: 0,
            behavior: "smooth",
          });
        }
      }, 2500);

    return () =>
      clearInterval(autoScroll);
  }, []);

  const renderCard = (
    item: {
      id: number;
      image: string;
      title: string;
    }
  ) => {
    return (
      <div
        key={item.id}
        className="
          shrink-0

          w-[85vw]
          sm:w-[320px]
          md:w-[340px]
          lg:w-full

          bg-white
          rounded-[20px]

          shadow-sm
          hover:shadow-xl

          transition-all
          duration-300

          overflow-hidden

          group
        "
      >

        {/* IMAGE AREA */}
        <div
          className="
            relative

            h-[220px]
            sm:h-[240px]
            lg:h-[230px]

            bg-[#fafafa]

            flex
            items-center
            justify-center

            overflow-hidden
          "
        >

          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="100vw"
            className="
              object-contain
              p-4

              group-hover:scale-105
              transition-transform
              duration-500
            "
          />

        </div>

        {/* CONTENT */}
        <div
          className="
            px-4
            py-4
            text-center
          "
        >

          {/* TITLE */}
          <h3
            className="
              text-[13px]
              sm:text-sm
              font-medium
              text-[#222]

              leading-relaxed

              min-h-[75px]
              mb-4
            "
          >
            {item.title}
          </h3>

          {/* BUTTON */}
          <button
            className="
              bg-[#A92683]
              hover:bg-[#8d1f6f]

              text-white

              px-5
              py-2.5

              rounded-full

              text-xs
              sm:text-sm
              font-semibold

              transition-all
              duration-300

              hover:scale-105
            "
          >
            View More
          </button>

        </div>

      </div>
    );
  };

  return (
    <section
      className="
        w-full
        bg-[#f5f5f5]
        py-8
        sm:py-12
        overflow-hidden
      "
    >

      {/* HEADING */}
      <div
        className="
          text-center
          mb-7
          sm:mb-10
        "
      >

        <h2
          className="
            text-3xl
            sm:text-5xl
            font-black
            text-[#A92683]
            mb-2
          "
        >
          Our Products
        </h2>

        <p
          className="
            text-sm
            sm:text-base
            text-[#666]
          "
        >
          Premium eco-friendly notebooks
          crafted for students &
          professionals.
        </p>

      </div>

      {/* DESKTOP GRID */}
      <div
        className="
          hidden
          lg:grid
          lg:grid-cols-4
          gap-6
          px-10
        "
      >

        {products.map((item) =>
          renderCard(item)
        )}

      </div>

      {/* MOBILE/TABLET SCROLL */}
      <div className="lg:hidden">

        <div
          ref={scrollRef}
          className="
            flex
            gap-5

            overflow-x-auto
            scroll-smooth
            scrollbar-hide

            px-4
            pb-2
          "
        >

          {products.map((item) =>
            renderCard(item)
          )}

        </div>

      </div>

    </section>
  );
}