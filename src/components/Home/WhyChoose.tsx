"use client";

import Image from "next/image";

const features = [
  {
    id: 1,
    icon: "/whychoose1.png",
    title: "Professional\nCraftsmanship",
    description:
      "Thoughtfully designed, ethically sourced.",
  },

  {
    id: 2,
    icon: "/whychoose2.png",
    title: "Target-Oriented\nSustainability",
    description:
      "Every product contributes to a healthier planet.",
  },

  {
    id: 3,
    icon: "/whychoose3.png",
    title: "Leaving Positive\nFootprints Everywhere",
    description:
      "Eco-friendly, high-quality, and built for change.",
  },

  {
    id: 4,
    icon: "/whychoose4.png",
    title: "For All Generations To\nMake a Difference",
    description:
      "For kids, students and professionals.",
  },
];

export default function WhyChoose() {
  return (
    <section
      className="
        w-full
        bg-[#f5f5f5]
        py-10
        sm:py-12
        md:py-14
        overflow-hidden
      "
    >

      {/* HEADING */}
      <div
        className="
          text-center
          mb-8
          sm:mb-10
        "
      >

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
          Why Choose BharatCopy?
        </h2>

      </div>

      {/* DESKTOP */}
      <div
        className="
          hidden
          lg:grid
          max-w-[1500px]
          mx-auto
          px-8
          grid-cols-4
          gap-x-8
        "
      >

        {features.map((item) => (
          <div
            key={item.id}
            className="
              flex
              flex-col
              items-center
              text-center
            "
          >

            {/* ICON */}
            <div
              className="
                relative
                w-[115px]
                h-[115px]
                mb-4
              "
            >

              <Image
                src={item.icon}
                alt={item.title}
                fill
                className="object-contain"
              />

            </div>

            {/* TITLE */}
            <h3
              className="
                text-[20px]
                xl:text-[22px]
                font-bold
                text-[#1a1a1a]
                leading-[1.3]
                mb-3
              "
            >
              {item.title
                .split("\n")
                .map((line, index) => (
                  <span
                    key={index}
                    className="block"
                  >
                    {line}
                  </span>
                ))}
            </h3>

            {/* DESCRIPTION */}
            <p
              className="
                text-[15px]
                xl:text-[16px]
                text-[#5a5a5a]
                leading-[1.6]
                max-w-[250px]
              "
            >
              {item.description}
            </p>

          </div>
        ))}

      </div>

      {/* MOBILE SLIDER */}
      <div
        className="
          lg:hidden
          overflow-x-auto
          scrollbar-hide
          snap-x
          snap-mandatory
          pb-2
        "
      >

        <div
          className="
            flex
            gap-4
            px-4
            w-max
          "
        >

          {features.map((item) => (
            <div
              key={item.id}
              className="
                snap-center
                min-w-[240px]
                max-w-[240px]
                bg-white
                rounded-[24px]
                p-6
                shadow-sm
                flex
                flex-col
                items-center
                text-center
              "
            >

              {/* ICON */}
              <div
                className="
                  relative
                  w-[95px]
                  h-[95px]
                  mb-4
                "
              >

                <Image
                  src={item.icon}
                  alt={item.title}
                  fill
                  className="object-contain"
                />

              </div>

              {/* TITLE */}
              <h3
                className="
                  text-[18px]
                  font-bold
                  text-[#1a1a1a]
                  leading-[1.3]
                  mb-3
                "
              >
                {item.title
                  .split("\n")
                  .map((line, index) => (
                    <span
                      key={index}
                      className="block"
                    >
                      {line}
                    </span>
                  ))}
              </h3>

              {/* DESCRIPTION */}
              <p
                className="
                  text-[14px]
                  text-[#5a5a5a]
                  leading-[1.6]
                "
              >
                {item.description}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}