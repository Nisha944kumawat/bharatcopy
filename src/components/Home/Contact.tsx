"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    requirement: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // WHATSAPP SUBMIT
  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    const text = `
*New Contact Inquiry*

👤 Name: ${formData.name}

📧 Email: ${formData.email}

📞 Phone: ${formData.phone}

📌 Requirement Type:
${formData.requirement}

📝 Message:
${formData.message}
    `;

    const whatsappNumber =
      "919351022500";

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;

    window.open(
      whatsappURL,
      "_blank"
    );
  };

  return (
    <section
      className="
        w-full
        bg-[#f5f5f5]
        py-8
        sm:py-10
        overflow-hidden
      "
    >

      {/* COMMON HEADING */}
      <div
        className="
          text-center
          mb-8
          px-4
        "
      >

        <span
          className="
            text-[#A92683]
            uppercase
            font-semibold
            tracking-wider
            text-xs
          "
        >
          Contact Information
        </span>

        <h2
          className="
            text-3xl
            sm:text-4xl
            font-black
            text-[#1a1a1a]
            mt-2
          "
        >
          Contact Us
        </h2>

      </div>

      <div
        className="
          max-w-[1320px]
          mx-auto
          px-4
          sm:px-6
          lg:px-8
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-5
          items-stretch
        "
      >

        {/* LEFT SIDE */}
        <div
          className="
            bg-white
            rounded-[22px]
            p-5
            sm:p-6
            border
            border-[#ececec]
            shadow-sm
            flex
            flex-col
            justify-between
          "
        >

          {/* ADDRESS */}
          <div
            className="
              flex
              items-start
              gap-3
              mb-5
            "
          >

            <div
              className="
                w-10
                h-10
                rounded-full
                bg-[#A92683]
                flex
                items-center
                justify-center
                shrink-0
              "
            >
              <MapPin
                className="text-white"
                size={18}
              />
            </div>

            <div>

              <h3
                className="
                  text-lg
                  font-bold
                  text-[#1a1a1a]
                  mb-1
                "
              >
                Address
              </h3>

              <p
                className="
                  text-[#666]
                  text-[14px]
                  leading-[1.5]
                "
              >
                Bharat Copy Udhyog,
                <br />
                D 18 Vivekanand colony
                khetri hous Outside,
                Chandpole, Jaipur,
                Rajasthan 302001
              </p>

            </div>

          </div>

          {/* PHONE */}
          <div
            className="
              flex
              items-center
              gap-3
              mb-5
            "
          >

            <div
              className="
                w-10
                h-10
                rounded-full
                bg-[#A92683]
                flex
                items-center
                justify-center
                shrink-0
              "
            >
              <Phone
                className="text-white"
                size={18}
              />
            </div>

            <div>

              <h3
                className="
                  text-base
                  font-bold
                  text-[#1a1a1a]
                "
              >
                Phone
              </h3>

              <a
                href="tel:+919351022500"
                className="
                  text-[14px]
                  text-[#666]
                "
              >
                +91 9351022500
              </a>

            </div>

          </div>

          {/* EMAIL */}
          <div
            className="
              flex
              items-center
              gap-3
              mb-5
            "
          >

            <div
              className="
                w-10
                h-10
                rounded-full
                bg-[#A92683]
                flex
                items-center
                justify-center
                shrink-0
              "
            >
              <Mail
                className="text-white"
                size={18}
              />
            </div>

            <div>

              <h3
                className="
                  text-base
                  font-bold
                  text-[#1a1a1a]
                "
              >
                Email
              </h3>

              <a
                href="mailto:bharatcopyudhyog99@gmail.com"
                className="
                  text-[14px]
                  text-[#666]
                  break-all
                "
              >
                bharatcopyudhyog99@gmail.com
              </a>

            </div>

          </div>

          {/* MAP */}
          <div
            className="
              overflow-hidden
              rounded-[18px]
              border
              border-[#ececec]
              mt-2
            "
          >

            <iframe
              src="https://www.google.com/maps?q=Bharat+Copy+Udhyog,+D+18+Vivekanand+colony+khetri+hous+Outside,+Chandpole,+Jaipur,+Rajasthan+302001&output=embed"
              width="100%"
              height="220"
              loading="lazy"
              className="border-0"
            />

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div
          className="
            bg-white
            rounded-[22px]
            p-5
            sm:p-6
            border
            border-[#ececec]
            shadow-sm
            flex
            flex-col
            justify-between
          "
        >

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="
              flex
              flex-col
              gap-4
              h-full
            "
          >

            {/* NAME + EMAIL */}
            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-2
                gap-4
              "
            >

              <div>

                <label
                  className="
                    block
                    text-sm
                    font-semibold
                    mb-1
                  "
                >
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="
                    w-full
                    h-[48px]
                    px-4
                    rounded-lg
                    border
                    border-[#ddd]
                    outline-none
                    focus:border-[#A92683]
                    text-sm
                  "
                />

              </div>

              <div>

                <label
                  className="
                    block
                    text-sm
                    font-semibold
                    mb-1
                  "
                >
                  Your Email
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="
                    w-full
                    h-[48px]
                    px-4
                    rounded-lg
                    border
                    border-[#ddd]
                    outline-none
                    focus:border-[#A92683]
                    text-sm
                  "
                />

              </div>

            </div>

            {/* PHONE + REQUIREMENT */}
            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-2
                gap-4
              "
            >

              <div>

                <label
                  className="
                    block
                    text-sm
                    font-semibold
                    mb-1
                  "
                >
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="
                    w-full
                    h-[48px]
                    px-4
                    rounded-lg
                    border
                    border-[#ddd]
                    outline-none
                    focus:border-[#A92683]
                    text-sm
                  "
                />

              </div>

              <div>

                <label
                  className="
                    block
                    text-sm
                    font-semibold
                    mb-1
                  "
                >
                  Requirement Type
                </label>

                <select
                  name="requirement"
                  required
                  value={
                    formData.requirement
                  }
                  onChange={handleChange}
                  className="
                    w-full
                    h-[48px]
                    px-4
                    rounded-lg
                    border
                    border-[#ddd]
                    outline-none
                    focus:border-[#A92683]
                    text-sm
                    bg-white
                  "
                >

                  <option value="">
                    Select Requirement
                  </option>

                  <option>
                    For Individual Customers (B2C)
                  </option>

                  <option>
                    For businesses (B2B)
                  </option>

                  <option>
                    Customized Notebooks & Exam Copies
                  </option>

                </select>

              </div>

            </div>

            {/* MESSAGE */}
            <div>

              <label
                className="
                  block
                  text-sm
                  font-semibold
                  mb-1
                "
              >
                Your Message
              </label>

              <textarea
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows={4}
                className="
                  w-full
                  rounded-xl
                  border
                  border-[#ddd]
                  px-4
                  py-3
                  outline-none
                  resize-none
                  focus:border-[#A92683]
                  text-sm
                "
              />

            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="
                h-[50px]
                rounded-full
                bg-[#A92683]
                hover:bg-[#8c1f6d]
                transition-all
                duration-300
                text-white
                font-semibold
                text-[15px]
                flex
                items-center
                justify-center
                gap-2
                mt-1
              "
            >

              <MessageCircle size={18} />

              Submit Query

            </button>

          </form>

        </div>

      </div>

    </section>
  );
}