import { HiShoppingBag } from "react-icons/hi2";
import { IoSearch } from "react-icons/io5";
import logo from "../../../assets/img/logo-3.svg";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const Navbar = () => {
  const menuItems = [
    {
      title: "Home",
      path: "/"
    },
    { title: "About", path: "/about" },
    {
      title: "Service",
      path: "/services",
      dropdown: [
        {
          title: "Services Style 1",
          path: "/services_page/services_style-1",
        },
        {
          title: "Services Style 2",
          path: "/services_page/services_style-2",
        },
        {
          title: "Services Style 3",
          path: "/services_page/services_style-3",
        },
      ],
    },
    {
      title: "Project",
      dropdown: [
        {
          title: "Project",
          path: "/project",
        },
        {
          title: "Project Single",
          path: "/project_single",
        },
      ],
    },
    {
      title: "Pages",
      dropdown: [
        {
          title: "Team",
          path: "/team",
        },
        {
          title: "Team Single",
          path: "/team_single",
        },
        {
          title: "Shop",
          path: "/shop",
        },
        {
          title: "Cart",
          path: "/cart",
        },
        {
          title: "Checkout",
          path: "/checkout",
        },
        {
          title: "Pricing",
          path: "/pricing",
        },
        {
          title: "404 Error",
          path: "/404_error",
        },
      ],
    },
    { title: "Contact", path: "/contact" },
  ];

  const [isFixed, setIsFixed] = useState(false);
  useEffect(() => {
    const onScroll = () => setIsFixed(window.scrollY >= 300);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${isFixed ? "fixed top-0 left-0 right-0 z-50 bg-white shadow-md transition-all duration-500" : "bg-white shadow-sm"}`}>
      <nav className="flex max-w-[1400px] px-10 mx-auto h-[100px] justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-zinc-800 flex items-center"
        >
          <img src={logo} alt="" />
        </Link>

        {/* Navigation Links */}
        <ul className="flex items-center gap-x-8 mr-[121px] font-semibold tracking-wide text-zinc-800 relative">
          {menuItems.map((item, idx) => (
            <li key={idx} className="relative group">
              <Link
                to={item.path || ""}
                className="text-xl text-[#000B47] hover:text-orange-500 transition-all duration-300"
              >
                {item.title}
              </Link>

              {/* Dropdown */}
              {item.dropdown && (
                <ul className="absolute left-0 top-[70%] hidden group-hover:block bg-white shadow-lg rounded-md py-3 w-52 mt-2 z-50">
                  {item.dropdown.map((dropItem, i) => (
                    <li key={i}>
                      <a
                        value={dropItem.path}
                        href={dropItem.path}
                        className="block px-5 py-2 text-sm text-[#000B47] hover:bg-orange-100 hover:text-orange-500 transition-all duration-300"
                      >
                        {dropItem.title}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        {/* Right Icons + Button */}
        <div className="flex items-center gap-x-4">
          <div className="flex items-center gap-x-3">
            <a
              href="#"
              className="relative bg-gray-100 w-13 h-13 flex items-center justify-center rounded-full hover:text-orange-500 transition-all duration-300"
            >
              <HiShoppingBag className="text-xl text-zinc-800" />
            </a>

            <a
              href="#"
              className="bg-gray-100 w-13 h-13 flex items-center justify-center rounded-full hover:text-orange-500 transition-all duration-300"
            >
              <IoSearch className="text-xl text-zinc-800" />
            </a>
          </div>

          <a
            href="#"
            className="bg-orange-500 text-white font-semibold px-8 py-4 rounded-none hover:bg-orange-600 transition-all duration-300"
          >
            Get In Touch
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
