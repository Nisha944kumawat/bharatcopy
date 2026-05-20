"use client";

import Image from "next/image";

export default function Customized() {
  // WHATSAPP MESSAGE
  const whatsappLink =
    "https://wa.me/919351022500?text=Hello%20%F0%9F%91%8B%0A%0AI%20am%20looking%20for%20customized%20notebooks%20%26%20exam%20copies%20under%20my%20brand%20name.%0ANeed%20details%20for%20bulk%20order%20including%20design%2C%20sizes%2C%20pages%2C%20cover%20options%2C%20pricing%2C%20and%20delivery.%0A%0APlease%20share%20quotation%20and%20product%20catalog.%20%F0%9F%98%8A";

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

      <div
        className="
          max-w-[1700px]
          mx-auto
          px-3
          sm:px-6
          lg:px-8
        "
      >
        {/* CLICKABLE IMAGE */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="
            block
            group
          "
        >

          <div
            className="
              relative
              w-full

              rounded-[22px]
              overflow-hidden

              shadow-lg
              hover:shadow-2xl

              transition-all
              duration-500
            "
          >

            {/* IMAGE */}
            <Image
              src="/customizedd.png"
              alt="Customized Notebooks"
              width={2000}
              height={900}
              priority
              className="
                w-full
                h-auto

                object-contain

                group-hover:scale-[1.02]

                transition-transform
                duration-500
              "
            />

            {/* OVERLAY */}
            <div
              className="
                absolute
                inset-0

                bg-black/0
                group-hover:bg-black/10

                transition-all
                duration-500
              "
            />

          </div>

        </a>

      </div>

    </section>
  );
}