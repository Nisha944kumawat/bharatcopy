"use client";

import Link from "next/link";

import { FaWhatsapp } from "react-icons/fa";

export default function WhatsappButton() {
  return (
    <Link
      href="https://wa.me/919351022500"
      target="_blank"
      className="
        fixed
        bottom-5
        right-5
        z-50
        w-16
        h-16
        rounded-full
        bg-green-500
        text-white
        flex
        items-center
        justify-center
        shadow-lg
        hover:scale-110
        hover:bg-green-600
        transition
        duration-300
      "
    >
      {/* WhatsApp Icon */}
      <FaWhatsapp className="text-3xl" />

      {/* Ping Animation */}
      <span
        className="
          absolute
          inset-0
          rounded-full
          bg-green-400
          animate-ping
          opacity-30
        "
      ></span>
    </Link>
  );
}
