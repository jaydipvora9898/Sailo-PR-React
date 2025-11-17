import React, { useState } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { HiOutlineChevronUp } from "react-icons/hi";
import footer_bg from "../../../assets/img/footer-bg.jpg";
import logo from "../../../assets/img/logo-2.svg";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Subscribed: ${email}`);
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-100"
        style={{ backgroundImage: `url(${footer_bg})` }}
      ></div>

      <div className="relative z-10 bg-[#000b47] opacity-90">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-12 lg:pt-20 pb-5">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-6">
              <div className="w-full h-12 rounded overflow-hidden">
                <img
                  src={logo}
                  alt="sailo logo"
                  className="w-full h-[115%] object-contain ms-[-23%]"
                />
              </div>

              <p className="text-white leading-relaxed max-w-xs">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Nesciunt iure blanditiis labore tempora inventore laborum error
                molestias.
              </p>

              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-10 h-10 grid place-items-center bg-[#05003c] hover:bg-[#ff5e14] transition-all duration-500"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 grid place-items-center bg-[#05003c] hover:bg-[#ff5e14] transition-all duration-500"
                >
                  <FaTwitter />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 grid place-items-center bg-[#05003c] hover:bg-[#ff5e14] transition-all duration-500"
                >
                  <FaInstagram />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 grid place-items-center bg-[#05003c] hover:bg-[#ff5e14] transition-all duration-500"
                >
                  <FaLinkedinIn />
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-2xl font-semibold mb-3">Our Services</h3>
              <div className="h-1 w-12 bg-orange-500 rounded mb-4"></div>
              <ul className="space-y-3 text-white">
                <li>
                  <a
                    href="#"
                    className="hover:text-[#ff5e14] transition-all duration-500"
                  >
                    Power & Energy Sectors
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#ff5e14] transition-all duration-500"
                  >
                    Architectures & Design
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#ff5e14] transition-all duration-500"
                  >
                    Explore Tiling & Painting
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#ff5e14] transition-all duration-500"
                  >
                    Petroleum Production
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#ff5e14] transition-all duration-500"
                  >
                    Petroleum Production
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-3">Navigation</h3>
              <div className="h-1 w-12 bg-orange-500 rounded mb-4"></div>
              <ul className="space-y-3 text-white">
                <li>
                  <a
                    href="#"
                    className="hover:text-[#ff5e14] transition-all duration-500"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#ff5e14] transition-all duration-500"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#ff5e14] transition-all duration-500"
                  >
                    Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#ff5e14] transition-all duration-500"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#ff5e14] transition-all duration-500"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-3">Newsletter</h3>
              <div className="h-1 w-12 bg-orange-500 rounded mb-4"></div>
              <p className="text-white mb-6">Get latest updates and offers</p>

              <form onSubmit={handleSubmit} className="flex items-center">
                <input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-transparent border border-orange-500 placeholder:text-white px-[27px] py-4 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full h-[57.5px] bg-orange-500 grid place-items-center"
                >
                  <FiArrowRight size={30} className="rotate-[-45deg]" />
                </button>
              </form>
            </div>
          </div>

          <div className="mt-12 border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between">
            <p className="text-center md:text-left text-white">
              Copyright © 2024 sailo by wpOceans. All Rights Reserved.
            </p>

            <button
              onClick={scrollToTop}
              className="mt-4 md:mt-0 ml-0 md:ml-4 w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center shadow-lg"
            >
              <HiOutlineChevronUp size={20} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
