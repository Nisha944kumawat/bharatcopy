"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    id: 1,
    image: "/heroo1.png",
    title: "Premium School\nNotebooks",
    subtitle:
      "High-quality notebooks crafted for smart students and modern classrooms.",
    brand: "BharatCopy Collection",
  },

  {
    id: 2,
    image: "/heroo2.png",
    title: "Creative Learning\nExperience",
    subtitle:
      "Beautiful stationery products designed for future learners.",
    brand: "Trusted By Schools",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const slider = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(slider);
  }, []);

  return (
    <section className="pt-16 bg-white overflow-hidden">
      <div
        className="
          relative
          w-full
          h-[260px]
          sm:h-[320px]
          md:h-[400px]
          lg:h-[480px]
          overflow-hidden
          bg-white
        "
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={slides[current].id}
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "-100%", opacity: 0 }}
            transition={{
              duration: 1,
              ease: "easeInOut",
            }}
            className="
              absolute
              inset-0
              w-full
              h-full
            "
          >
            {/* IMAGE */}
            <div
              className="
                absolute
                inset-0
                w-full
                h-full
                overflow-hidden
              "
            >
              <Image
                src={slides[current].image}
                alt={slides[current].title}
                fill
                priority
                className="
                  object-cover
                  object-center
                "
              />
            </div>

            {/* TEXT */}
            <div
              className="
                absolute
                inset-0
                z-10
                flex
                items-center
                px-5
                sm:px-10
                md:px-14
                lg:px-24
              "
            >
              {/* TEXT BOX WITH GRADIENT */}
              <div
                className="
                  relative
                  max-w-[520px]
                  p-4
                  sm:p-6
                  rounded-xl
                  bg-gradient-to-r
                  from-black/75
                  via-black/45
                  to-transparent
                "
              >
                {/* TITLE */}
                <h1
                  className="
                    text-2xl
                    sm:text-3xl
                    md:text-5xl
                    lg:text-6xl
                    font-black
                    text-white
                    leading-[1.05]
                    mb-4
                  "
                >
                  {slides[current].title
                    .split("\n")
                    .map((line, index) => (
                      <span key={index} className="block">
                        {line}
                      </span>
                    ))}
                </h1>

                {/* SUBTITLE */}
                <p
                  className="
                    text-xs
                    sm:text-sm
                    md:text-base
                    lg:text-lg
                    text-gray-100
                    leading-relaxed
                    mb-5
                    max-w-[480px]
                  "
                >
                  {slides[current].subtitle}
                </p>

                {/* BUTTON */}
                <button
                  className="
                    bg-[#A92683]
                    hover:bg-[#8a1f6a]
                    transition-all
                    duration-300
                    text-white
                    px-5
                    py-2.5
                    rounded-full
                    text-xs
                    sm:text-sm
                    md:text-base
                    font-semibold
                    shadow-lg
                  "
                >
                  {slides[current].brand}
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}