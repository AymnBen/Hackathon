import { Link } from "react-router-dom";
import { images } from "../constants";
import { Link as LinkScroll } from "react-scroll";
import { useState } from "react";
import { FiMenu } from "react-icons/fi"; // Importing burger menu icon from react-icons

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItemsInfo = [
    {
      name: "Home",
      linkto: 'home'
    },
    {
      name: "Our Features",
      linkto: 'our-features'
    },
    {
      name: "Testimonials",
      linkto: 'testimonials'
    },
    {
      name: "FAQs",
      linkto: 'faqs'
    },
    {
      name: "Contact Us",
      linkto: 'contact us'
    }

  ];

  return (
    <section className="w-full">
      <div className="w-11/12 lg:w-3/4 h-32 mx-auto flex justify-between items-center">
        <div className="logo">
          <img src={images.OfpptLogo} className="size-24" alt="OFPTP Logo" />
        </div>
        <div className="lg:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-3xl">
            <FiMenu />
          </button>
        </div>
        <div className={`absolute top-20 right-5 lg:shadow-none bg-white shadow-md rounded-lg p-5 lg:p-0 lg:static lg:flex lg:items-center ${isMenuOpen ? 'block' : 'hidden'} lg:block`}>
          <ul className="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-10">
            {
              navItemsInfo.map((item, index) => (
                <LinkScroll
                  key={index}
                  to={item.linkto}
                  spy={true}
                  smooth={true}
                  offset={-10}
                  duration={500}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <li
                    className="font-medium cursor-pointer hover:font-semibold"
                  >
                    {item.name}
                  </li>
                </LinkScroll>
              ))
            }
          </ul>
        </div>
        <Link to={'/register'} className="hidden lg:block">
          <div className="text-white font-medium p-3 rounded-xl bg-[#204AC0] hover:bg-[#212f55] duration-150">
            Get Started
          </div>
        </Link>
      </div>
    </section>
  );
};

export default Header;
