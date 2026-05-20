"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
} from "react";

const platforms = [
  {
    id: 1,
    name: "Flipkart",
    image: "/flipkart.png",
    link: "https://www.flipkart.com",
  },

  {
    id: 2,
    name: "Amazon",
    image: "/amazon.png",
    link: "https://www.amazon.in",
  },

  {
    id: 3,
    name: "Meesho",
    image: "/meesho.png",
    link: "https://www.meesho.com",
  },
];

export default function FeaturedPlatforms() {
  const scrollRef =
    useRef<HTMLDivElement>(null);

  const [isMobile, setIsMobile] =
    useState(false);

  // MOBILE CHECK
  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(
        window.innerWidth < 1024
      );
    };

    checkScreen();

    window.addEventListener(
      "resize",
      checkScreen
    );

    return () =>
      window.removeEventListener(
        "resize",
        checkScreen
      );
  }, []);

  // AUTO SCROLL ONLY MOBILE
  useEffect(() => {
    if (!isMobile) return;

    const container =
      scrollRef.current;

    if (!container) return;

    const autoScroll =
      setInterval(() => {
        container.scrollBy({
          left: 220,
          behavior: "smooth",
        });

        // RESET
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
      }, 2200);

    return () =>
      clearInterval(autoScroll);
  }, [isMobile]);

  return (
    <section
      className="
        relative
        w-full
        bg-[#ffffff]
        py-5
        sm:py-7
        overflow-hidden
      "
    >

      {/* BG EFFECT */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.04]
          bg-[radial-gradient(circle,#000_1px,transparent_1px)]
          [background-size:38px_38px]
        "
      />

      <div
        className="
          relative
          z-10
          max-w-[1100px]
          mx-auto
          px-4
        "
      >

        {/* HEADING */}
        <div
          className="
            text-center
            mb-5
          "
        >

          <h2
            className="
              text-3xl
              sm:text-4xl
              font-black
              text-[#A92683]
              mb-2
            "
          >
            Featured in
          </h2>

          <p
            className="
              text-[#777]
              text-xs
              sm:text-sm
            "
          >
            For customers looking to purchase small quantities such as 1 or 2 notebooks,
             Bharat Copy Udyog also directly sells its products through popular online 
             platforms like Amazon, Flipkart, and Meesho. Through these platforms, customers 
             can easily access and order our trusted stationery products with the convenience
              of online shopping, secure payment options, and doorstep delivery. Whether for 
              school, college, office work, tuition classes, or personal use, our notebooks 
              and stationery items are available in small quantities at reasonable prices, 
            ensuring quality products are accessible to every customer.
          </p>

        </div>

        {/* LOGOS */}
        <div
          ref={scrollRef}
          className="
            flex
            lg:grid
            lg:grid-cols-3

            gap-4

            overflow-x-auto
            lg:overflow-visible

            scroll-smooth
            scrollbar-hide
          "
        >

          {platforms.map(
            (item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  shrink-0

                  w-[120px]
                  h-[120px]

                  sm:w-[135px]
                  sm:h-[135px]

                  lg:w-[145px]
                  lg:h-[145px]

                  rounded-full
                  bg-gray-100

                  flex
                  items-center
                  justify-center

                  shadow-md

                  hover:scale-105
                  hover:shadow-xl

                  transition-all
                  duration-300

                  p-5

                  mx-auto
                "
              >

                <div
                  className="
                    relative
                    w-full
                    h-full
                  "
                >

                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="100vw"
                    className="
                      object-contain
                    "
                  />

                </div>

              </a>
            )
          )}

        </div>

      </div>

    </section>
  );
}