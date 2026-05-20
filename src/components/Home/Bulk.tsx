"use client";

import Image from "next/image";

export default function Bulk() {
  // WHATSAPP MESSAGE
  const whatsappLink =
    "https://wa.me/919351022500?text=Hello%20%F0%9F%91%8B%0A%0AI%20am%20interested%20in%20bulk%20orders%20of%20notebooks%20%26%20exam%20copies%20with%20custom%20branding.%0APlease%20share%20quotation%20and%20product%20details.%20%F0%9F%98%8A";

  return (
    <section
      className="
        w-full
        bg-[#ffffff]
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
              src="/bulkk.png"
              alt="Bulk Orders"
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