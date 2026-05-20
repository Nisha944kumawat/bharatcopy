"use client";

import Image from "next/image";

export default function About() {
  return (
    <section
      className="
        w-full
        bg-[#ffffff]
        py-6
        sm:py-8
        md:py-10
        overflow-hidden
      "
    >

      {/* HEADING */}
      <div className="text-center mb-6 sm:mb-8">

        <h2
          className="
            text-3xl
            sm:text-4xl
            md:text-5xl
            font-black
            text-black
            tracking-tight
          "
        >
          Meet the founders of BharatCopy
        </h2>

      </div>

      {/* MAIN SECTION */}
      <div
        className="
          max-w-[1400px]
          mx-auto
          px-5
          sm:px-8
          md:px-10
          lg:px-16
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-6
          lg:gap-10
          items-center
        "
      >

        {/* LEFT CONTENT */}
        <div
          className="
            order-2
            lg:order-1
          "
        >

          {/* NAME */}
          <h3
            className="
              text-2xl
              sm:text-3xl
              md:text-4xl
              font-bold
              text-black
              mb-4
            "
          >
            Bharat Copy Udyog
          </h3>

          {/* DESCRIPTION */}
          <p
            className="
              text-[15px]
              sm:text-[16px]
              md:text-[18px]
              leading-[1.8]
              text-[#4d4d4d]
              max-w-[720px]
            "
          >
            Since 1995{" "}
            <span className="font-semibold text-black">
              Bharat Copy Udyog
            </span>{" "}
            has been a trusted name in notebook and stationery manufacturing,
            delivering premium quality products with strong binding and smooth
            writing experience. With a production capacity of 20,000+
            notebooks per day and over 2000 satisfied clients, we specialize
            in notebooks, registers, files, and customized stationery
            solutions.

            <br />
            <br />

            Backed by a ₹5 Crore+ yearly turnover, we ensure reliable bulk
            manufacturing and delivery within 7 days. Our commitment to
            quality, timely service, and customer satisfaction makes us a
            preferred choice for schools, institutions, wholesalers, and
            businesses.
          </p>

        </div>

        {/* RIGHT IMAGE */}
        <div
          className="
            relative
            flex
            justify-center
            items-center
            order-1
            lg:order-2
          "
        >

          {/* MAIN CIRCLE */}
          <div
            className="
              relative
              w-[240px]
              h-[240px]
              sm:w-[320px]
              sm:h-[320px]
              md:w-[400px]
              md:h-[400px]
              lg:w-[460px]
              lg:h-[460px]
            "
          >

            {/* OUTER BORDER */}
            <div
              className="
                absolute
                inset-0
                rounded-full
                border-[4px]
                border-[#4DB5B8]
              "
            />

            {/* PURPLE CIRCLE */}
            <div
              className="
                absolute
                inset-[16px]
                rounded-full
                bg-[#A92683]
              "
            />

            {/* IMAGE */}
            <div
              className="
                absolute
                inset-[34px]
                rounded-full
                overflow-hidden
                border-[6px]
                border-white
                shadow-2xl
              "
            >

              <Image
                src="/about.jpeg"
                alt="Founder"
                fill
                className="
                  object-cover
                  object-top
                "
              />

            </div>

            {/* TOP BLUE CIRCLE */}
            <div
              className="
                absolute
                top-[5px]
                right-[60px]
                w-[55px]
                h-[55px]
                sm:w-[80px]
                sm:h-[80px]
                rounded-full
                bg-[#4DB5B8]
              "
            />

            {/* TOP PURPLE CIRCLE */}
            <div
              className="
                absolute
                top-[5px]
                right-[5px]
                w-[38px]
                h-[38px]
                sm:w-[55px]
                sm:h-[55px]
                rounded-full
                bg-[#812166]
              "
            />

            {/* SMALL DOT */}
            <div
              className="
                absolute
                top-[75px]
                right-[8px]
                w-[16px]
                h-[16px]
                sm:w-[24px]
                sm:h-[24px]
                rounded-full
                bg-[#812166]
              "
            />

            {/* FLOWER */}
            <div
              className="
                absolute
                bottom-[5px]
                left-[-5px]
                w-[55px]
                h-[55px]
                sm:w-[75px]
                sm:h-[75px]
                rotate-[-15deg]
              "
            >

              <Image
                src="/about1.png"
                alt="Decoration"
                fill
                className="object-contain"
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}