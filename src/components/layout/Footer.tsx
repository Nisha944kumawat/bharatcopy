import Link from "next/link";
import Image from "next/image";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaWhatsapp,
  FaArrowRight,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

import Container from "../common/Container";

export default function Footer() {
  return (
    <footer className="bg-[#A92683] text-white pt-12 pb-8">
      <Container>
        {/* TOP */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-5
            gap-8
            border-b
            border-white/10
            pb-6
          "
        >
          {/* LOGO */}
          <div>
            <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center mb-4 overflow-hidden">
              <Image
                src="/logo.png"
                alt="BharatCopy"
                width={70}
                height={70}
                className="object-contain"
              />
            </div>

            <p className="text-white leading-7">
              Since 1995, Bharat Copy Udyog has been a trusted name in notebook
              and stationery manufacturing, known for premium quality, strong
              binding, and a smooth writing experience.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-xl font-semibold mb-5">Quick Links</h3>

            <div className="flex flex-col gap-3">
              <Link
                href="#"
                className="group flex items-center gap-2 transition-all duration-300 hover:-translate-y-1"
              >
                <FaArrowRight
                  size={12}
                  className="text-gray-400 group-hover:text-white transition"
                />
                <span className="text-white group-hover:text-gray-400 transition">
                  Home
                </span>
              </Link>

              <Link
                href="#"
                className="group flex items-center gap-2 transition-all duration-300 hover:-translate-y-1"
              >
                <FaArrowRight
                  size={12}
                  className="text-gray-400 group-hover:text-white transition"
                />
                <span className="text-white group-hover:text-gray-400 transition">
                  About Us
                </span>
              </Link>

              <Link
                href="#"
                className="group flex items-center gap-2 transition-all duration-300 hover:-translate-y-1"
              >
                <FaArrowRight
                  size={12}
                  className="text-gray-400 group-hover:text-white transition"
                />
                <span className="text-white group-hover:text-gray-400 transition">
                  Blog
                </span>
              </Link>

              <Link
                href="#"
                className="group flex items-center gap-2 transition-all duration-300 hover:-translate-y-1"
              >
                <FaArrowRight
                  size={12}
                  className="text-gray-400 group-hover:text-white transition"
                />
                <span className="text-white group-hover:text-gray-400 transition">
                  Contact Us
                </span>
              </Link>
            </div>
          </div>

          {/* BRANDS */}
          <div>
            <h3 className="text-xl font-semibold mb-5">Brands</h3>

            <div className="flex flex-col gap-3">
              <Link
                href="#"
                className="group flex items-center gap-2 transition-all duration-300 hover:-translate-y-1"
              >
                <FaArrowRight
                  size={12}
                  className="text-gray-400 group-hover:text-white transition"
                />
                <span className="text-white group-hover:text-gray-400 transition">
                  Negi
                </span>
              </Link>

              <Link
                href="#"
                className="group flex items-center gap-2 transition-all duration-300 hover:-translate-y-1"
              >
                <FaArrowRight
                  size={12}
                  className="text-gray-400 group-hover:text-white transition"
                />
                <span className="text-white group-hover:text-gray-400 transition">
                  Hawamahal
                </span>
              </Link>

              <Link
                href="#"
                className="group flex items-center gap-2 transition-all duration-300 hover:-translate-y-1"
              >
                <FaArrowRight
                  size={12}
                  className="text-gray-400 group-hover:text-white transition"
                />
                <span className="text-white group-hover:text-gray-400 transition">
                  Tiago
                </span>
              </Link>

              <Link
                href="#"
                className="group flex items-center gap-2 transition-all duration-300 hover:-translate-y-1"
              >
                <FaArrowRight
                  size={12}
                  className="text-gray-400 group-hover:text-white transition"
                />
                <span className="text-white group-hover:text-gray-400 transition">
                  Yuvraj
                </span>
              </Link>
            </div>
          </div>

          {/* PAGES */}
          <div>
            <h3 className="text-xl font-semibold mb-5">Pages</h3>

            <div className="flex flex-col gap-3">
              <Link
                href="#"
                className="group flex items-center gap-2 transition-all duration-300 hover:-translate-y-1"
              >
                <FaArrowRight
                  size={12}
                  className="text-gray-400 group-hover:text-white transition"
                />
                <span className="text-white group-hover:text-gray-400 transition">
                  Privacy Policy
                </span>
              </Link>

              <Link
                href="#"
                className="group flex items-center gap-2 transition-all duration-300 hover:-translate-y-1"
              >
                <FaArrowRight
                  size={12}
                  className="text-gray-400 group-hover:text-white transition"
                />
                <span className="text-white group-hover:text-gray-400 transition">
                  Cancellation & Refunds Policy
                </span>
              </Link>

              <Link
                href="#"
                className="group flex items-center gap-2 transition-all duration-300 hover:-translate-y-1"
              >
                <FaArrowRight
                  size={12}
                  className="text-gray-400 group-hover:text-white transition"
                />
                <span className="text-white group-hover:text-gray-400 transition">
                  Shipping policy
                </span>
              </Link>

              <Link
                href="#"
                className="group flex items-center gap-2 transition-all duration-300 hover:-translate-y-1"
              >
                <FaArrowRight
                  size={12}
                  className="text-gray-400 group-hover:text-white transition"
                />
                <span className="text-white group-hover:text-gray-400 transition">
                  Terms and Conditions
                </span>
              </Link>
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Contact Information
            </h3>

            <div className="flex flex-col gap-4">
              <a
                href="mailto:bharatcopyudhyog99@gmail.com"
                className="group flex items-start gap-3 transition-all duration-300 hover:-translate-y-1"
              >
                <FaEnvelope className="mt-1 text-gray-400 group-hover:text-white transition" />
                <span className="text-white group-hover:text-gray-400 transition break-all">
                  bharatcopyudhyog99@gmail.com
                </span>
              </a>

              <a
                href="tel:+919351022500"
                className="group flex items-start gap-3 transition-all duration-300 hover:-translate-y-1"
              >
                <FaPhoneAlt className="mt-1 text-gray-400 group-hover:text-white transition" />
                <span className="text-white group-hover:text-gray-400 transition">
                  +91 9351022500
                </span>
              </a>

              <a
                href="#"
                className="group flex items-start gap-3 transition-all duration-300 hover:-translate-y-1"
              >
                <FaMapMarkerAlt
                  size={40}
                  className="mt-1 text-gray-400 group-hover:text-white transition"
                />

                <span className="text-white group-hover:text-gray-400 transition">
                  Bharat Copy Udhyog,D 18 Vivekanand colony khetri hous
                  Outside, Chandpole, Jaipur, Rajasthan 302001
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div
          className="
            pt-4
            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-6
          "
        >
          {/* COPYRIGHT */}
          <p className="text-gray-300 text-sm text-center md:text-left">
            © 2026 BharatCopy. All rights reserved: Innovated by{" "}
            <a
              href="https://agilesolutions.co.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white transition"
            >
              ❤️ Agile Edtech Solutions Pvt Ltd.
            </a>
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex items-center gap-4">
            <Link
              href="#"
              className="
                w-10
                h-10
                rounded-full
                bg-white/10
                flex
                items-center
                justify-center
                hover:bg-white
                hover:text-[#A92683]
                transition
              "
            >
              <FaFacebookF />
            </Link>

            <Link
              href="#"
              className="
                w-10
                h-10
                rounded-full
                bg-white/10
                flex
                items-center
                justify-center
                hover:bg-white
                hover:text-[#A92683]
                transition
              "
            >
              <FaInstagram />
            </Link>

            <Link
              href="#"
              className="
                w-10
                h-10
                rounded-full
                bg-white/10
                flex
                items-center
                justify-center
                hover:bg-white
                hover:text-[#A92683]
                transition
              "
            >
              <FaLinkedinIn />
            </Link>

            <Link
              href="#"
              className="
                w-10
                h-10
                rounded-full
                bg-white/10
                flex
                items-center
                justify-center
                hover:bg-white
                hover:text-[#A92683]
                transition
              "
            >
              <FaYoutube />
            </Link>

            <Link
              href="#"
              className="
                w-10
                h-10
                rounded-full
                bg-white/10
                flex
                items-center
                justify-center
                hover:bg-white
                hover:text-[#A92683]
                transition
              "
            >
              <FaWhatsapp />
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}