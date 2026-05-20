"use client";

import { useRef } from "react";
import {
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Ravindra Kumar Patel",
    time: "1 month ago",
    review:
      "Reliable wholesaler with competitive prices, decent quality products and timely delivery. Good for bulk purchases.",
    color: "bg-lime-500",
  },

  {
    id: 2,
    name: "Ritu Gupta",
    time: "2 months ago",
    review:
      "Bharat copy udhyog is a best manufacturer company and provides best wholesale price.",
    color: "bg-orange-500",
  },

  {
    id: 3,
    name: "Kamlesh Gupta",
    time: "3 months ago",
    review:
      "Quality acchi quality acchi hai with good finishing and service.",
    color: "bg-indigo-500",
  },

  {
    id: 4,
    name: "Sachin Meena",
    time: "21 hours ago",
    review:
      "Bharat Copy Udyog is one of the best copy manufacturers company in Rajasthan.",
    color: "bg-pink-500",
  },

  {
    id: 5,
    name: "Naresh Sharma",
    time: "7 months ago",
    review:
      "Very nice paper quality and premium notebook finishing.",
    color: "bg-yellow-500",
  },

  {
    id: 6,
    name: "Anil Kumar",
    time: "5 months ago",
    review:
      "Good service and best quality products. Totally satisfied.",
    color: "bg-green-600",
  },

  {
    id: 7,
    name: "Aryan Joshi",
    time: "7 months ago",
    review:
      "Very great company for notebook and answer sheet needs. Customer service is top notch.",
    color: "bg-sky-500",
  },

  {
    id: 8,
    name: "Nitesh Bajaj",
    time: "8 months ago",
    review:
      "Very good organization. Notebooks available at low rates with great quality.",
    color: "bg-red-500",
  },
];

export default function Testimonials() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: -340,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: 340,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      className="
        w-full
        bg-gray-100
        py-12
        overflow-hidden
      "
    >

      {/* HEADING */}
      <div
        className="
          text-center
          mb-10
          px-4
        "
      >

        <h2
          className="
            text-4xl
            sm:text-5xl
            md:text-6xl
            font-black
            text-[#A92683]
            mb-4
          "
        >
          Customer Reviews
        </h2>

        <p
          className="
            text-[15px]
            sm:text-[18px]
            text-gray-600
            max-w-[800px]
            mx-auto
          "
        >
          Genuine Google reviews from schools,
          wholesalers and notebook distributors.
        </p>

      </div>

      {/* MAIN WRAPPER */}
      <div
        className="
          max-w-[1600px]
          mx-auto
          px-4
          sm:px-8
          lg:px-14
        "
      >

        {/* MOBILE FIXED CARD */}
        <div
          className="
            lg:hidden
            w-full
            mb-6
          "
        >

          <div
            className="
              w-full
              h-[250px]
              bg-gray-200
              rounded-[22px]
              p-6
              border
              border-[#e9e9e9]
              shadow-sm
              flex
              flex-col
              justify-center
            "
          >

            <div className="flex items-center gap-4">

              <img
                src="/logo.png"
                alt="logo"
                className="
                  w-[70px]
                  h-[70px]
                  object-contain
                "
              />

              <div>

                <h3
                  className="
                    text-[22px]
                    font-bold
                    text-black
                    leading-tight
                    mb-2
                  "
                >
                  Bharat Copy
                  <br />
                  Udhyog
                </h3>

                <div className="flex gap-1 mb-2">

                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="
                        w-5
                        h-5
                        fill-yellow-400
                        text-yellow-400
                      "
                    />
                  ))}

                </div>

                <p
                  className="
                    text-[16px]
                    text-[#555]
                  "
                >
                  1000+ Google reviews
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* DESKTOP LAYOUT */}
        <div
          className="
            flex
            flex-col
            lg:flex-row
            gap-5
            items-start
          "
        >

          {/* DESKTOP FIXED CARD */}
          <div
            className="
              hidden
              lg:flex
              w-[320px]
              h-[290px]
              bg-gray-200
              rounded-[22px]
              p-6
              border
              border-[#e9e9e9]
              shadow-sm
              flex-shrink-0
              flex-col
              justify-center
            "
          >

            <div className="flex items-center gap-4">

              <img
                src="/logo.png"
                alt="logo"
                className="
                  w-[70px]
                  h-[70px]
                  object-contain
                "
              />

              <div>

                <h3
                  className="
                    text-[22px]
                    font-bold
                    text-black
                    leading-tight
                    mb-2
                  "
                >
                  Bharat Copy
                  <br />
                  Udhyog
                </h3>

                <div className="flex gap-1 mb-2">

                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="
                        w-5
                        h-5
                        fill-yellow-400
                        text-yellow-400
                      "
                    />
                  ))}

                </div>

                <p
                  className="
                    text-[16px]
                    text-[#555]
                  "
                >
                  1000+ Google reviews
                </p>

              </div>

            </div>

          </div>

          {/* REVIEW SLIDER */}
          <div className="relative flex-1 w-full">

            {/* LEFT BUTTON */}
            <button
              onClick={scrollLeft}
              className="
                hidden
                md:flex
                absolute
                left-2
                top-1/2
                -translate-y-1/2
                z-20
                w-[42px]
                h-[42px]
                rounded-full
                bg-white
                shadow-lg
                items-center
                justify-center
                border
                border-[#e5e5e5]
                hover:bg-[#A92683]
                hover:text-white
                transition-all
              "
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* RIGHT BUTTON */}
            <button
              onClick={scrollRight}
              className="
                hidden
                md:flex
                absolute
                right-2
                top-1/2
                -translate-y-1/2
                z-20
                w-[42px]
                h-[42px]
                rounded-full
                bg-white
                shadow-lg
                items-center
                justify-center
                border
                border-[#e5e5e5]
                hover:bg-[#A92683]
                hover:text-white
                transition-all
              "
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* SCROLL AREA */}
            <div
              ref={sliderRef}
              className="
                flex
                gap-5
                overflow-x-auto
                scroll-smooth
                scrollbar-hide
                pb-2
              "
            >

              {reviews.map((item) => (

                <a
                  key={item.id}
                  href="https://maps.google.com/?q=Bharat+Copy+Udyog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    min-w-[300px]
                    max-w-[300px]
                    h-[290px]
                    bg-gray-200
                    rounded-[22px]
                    p-5
                    border
                    border-[#ececec]
                    shadow-sm
                    hover:shadow-xl
                    transition-all
                    duration-300
                    flex-shrink-0
                    flex
                    flex-col
                  "
                >

                  {/* TOP */}
                  <div
                    className="
                      flex
                      justify-between
                      items-start
                      mb-4
                    "
                  >

                    <div className="flex gap-3">

                      <div
                        className={`
                          w-[54px]
                          h-[54px]
                          rounded-full
                          flex
                          items-center
                          justify-center
                          text-white
                          text-[24px]
                          font-semibold
                          ${item.color}
                        `}
                      >
                        {item.name.charAt(0)}
                      </div>

                      <div>

                        <h3
                          className="
                            text-[18px]
                            font-bold
                            leading-tight
                            text-black
                            max-w-[150px]
                          "
                        >
                          {item.name}
                        </h3>

                        <p
                          className="
                            text-[14px]
                            text-[#777]
                            mt-1
                          "
                        >
                          {item.time}
                        </p>

                      </div>

                    </div>

                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                      alt="google"
                      className="
                        w-6
                        h-6
                      "
                    />

                  </div>

                  {/* STARS */}
                  <div className="flex gap-1 mb-4">

                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="
                          w-5
                          h-5
                          fill-yellow-400
                          text-yellow-400
                        "
                      />
                    ))}

                  </div>

                  {/* REVIEW */}
                  <p
                    className="
                      text-[16px]
                      leading-[1.8]
                      text-[#333]
                    "
                  >
                    {item.review}
                  </p>

                </a>

              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}