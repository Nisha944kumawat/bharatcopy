"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import { useState } from "react";

import Container from "../common/Container";

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);

  const navLinks = [
    "Home",
    "About Us",
    "Our Brands",
    "Blog",
    "Contact Us",
  ];

  // Call Number
  const phoneNumber = "+919351022500";

  // WhatsApp Message
  const whatsappMessage = `Hello 👋

I am interested in bulk orders of notebooks & exam copies with custom branding.
Please share quotation and product details. 😊`;

  // WhatsApp Link
  const whatsappLink = `https://wa.me/919351022500?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white border-b border-gray-200 shadow-sm py-1">
      <Container>
        <div className="flex items-center justify-between">
          
          {/* LOGO */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Image
                src="/logo.png"
                alt="BharatCopy Logo"
                width={220}
                height={120}
                priority
                className="w-auto h-20 object-contain"
              />
            </Link>
          </div>

          {/* DESKTOP MENU CENTER */}
          <div className="hidden lg:flex flex-1 justify-center">
            <nav className="flex items-center gap-10">
              {navLinks.map((item, index) => (
                <Link
                  key={index}
                  href="#"
                  className="
                    text-[20px]
                    font-medium
                    text-gray-800
                    hover:text-[#A92683]
                    transition
                    duration-300
                  "
                >
                  {item}
                </Link>
              ))}
            </nav>
          </div>

          {/* RIGHT SIDE BUTTONS */}
          <div className="flex items-center gap-4">

            {/* CALL BUTTON */}
            <a
              href={`tel:${phoneNumber}`}
              className="
                hidden sm:flex
                items-center
                justify-center
                gap-2
                px-5
                py-3
                rounded-full
                bg-[#A92683]
                text-white
                font-semibold
                text-sm
                transition-all
                duration-300
                hover:bg-white
                hover:text-[#A92683]
                border-2
                border-[#A92683]
                hover:scale-105
                shadow-md
              "
            >
              <Phone size={18} />
              {phoneNumber}
            </a>

            {/* B2B ORDERS BUTTON */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="
                hidden sm:flex
                items-center
                justify-center
                gap-2
                px-5
                py-3
                rounded-full
                border-2
                border-[#A92683]
                text-[#A92683]
                font-semibold
                text-sm
                transition-all
                duration-300
                hover:bg-[#A92683]
                hover:text-white
                hover:scale-105
                shadow-md
              "
            >
              <FaWhatsapp size={18} />
              Bulk Orders
            </a>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="lg:hidden"
            >
              {mobileMenu ? <X size={30} /> : <Menu size={30} />}
            </button>
          </div>
        </div>
      </Container>

      {/* MOBILE MENU */}
      {mobileMenu && (
        <div
          className="
            lg:hidden
            bg-white
            border-t
            border-gray-200
            shadow-md
          "
        >
          <Container>
            <nav className="flex flex-col py-5">
              {navLinks.map((item, index) => (
                <Link
                  key={index}
                  href="#"
                  className="
                    py-4
                    border-b
                    border-gray-100
                    text-gray-800
                    font-medium
                    hover:text-[#A92683]
                    transition
                  "
                >
                  {item}
                </Link>
              ))}

              {/* MOBILE BUTTONS */}
              <div className="flex flex-col gap-4 mt-5">

                <a
                  href={`tel:${phoneNumber}`}
                  className="
                    w-full
                    flex
                    items-center
                    justify-center
                    gap-2
                    text-center
                    px-5
                    py-3
                    rounded-full
                    bg-[#A92683]
                    text-white
                    font-semibold
                    transition-all
                    duration-300
                    hover:bg-white
                    hover:text-[#A92683]
                    border-2
                    border-[#A92683]
                  "
                >
                  <Phone size={18} />
                  {phoneNumber}
                </a>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    w-full
                    flex
                    items-center
                    justify-center
                    gap-2
                    text-center
                    px-5
                    py-3
                    rounded-full
                    border-2
                    border-[#A92683]
                    text-[#A92683]
                    font-semibold
                    transition-all
                    duration-300
                    hover:bg-[#A92683]
                    hover:text-white
                  "
                >
                  <FaWhatsapp size={18} />
                  Bulk Orders
                </a>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}