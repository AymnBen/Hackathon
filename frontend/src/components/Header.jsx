import { Link } from "react-router-dom";
import { images } from "../constants";
import { Link as LinkScroll } from "react-scroll";
import { useState } from "react";
import { FiMenu } from "react-icons/fi"; // Importing burger menu icon from react-icons

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isInscritMenuOpen, setIsInscritMenuOpen] = useState(false);
  const [isInscritMenuOpenResp, setIsInscritMenuOpenResp] = useState(false);

  const navItemsInfo = [
    {
      name: "Home",
      linkto: "home",
    },
    {
      name: "Our Features",
      linkto: "our-features",
    },
    {
      name: "Testimonials",
      linkto: "testimonials",
    },
    {
      name: "FAQs",
      linkto: "faqs",
    },
    {
      name: "Contact Us",
      linkto: "contact-us",
    },
  ];

  const InscritItems = [
    {
      name: "Entreprise",
      linkto: "entreprise-form",
    },
    {
      name: "Etablissement",
      linkto: "etablissement-form",
    },
    {
      name: "Intervenants",
      linkto: "intervenants-form",
    },
  ];

  return (
    <section className="w-full">
      <div className="w-11/12 lg:w-3/4 h-32 mx-auto flex justify-between items-center">
        <div className="logo">
          <img src={images.OfpptLogo} className="size-24" alt="OFPTP Logo" />
        </div>
        <div className="lg:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-3xl"
          >
            <FiMenu />
          </button>
        </div>
        <div
          className={`absolute top-20 right-5 lg:shadow-none bg-white shadow-md rounded-lg p-5 lg:p-0 lg:static lg:flex lg:items-center ${isMenuOpen ? "block" : "hidden"
            } lg:block`}
        >
          <ul className="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-10">
            {navItemsInfo.map((item, index) => (
              <LinkScroll
                key={index}
                to={item.linkto}
                spy={true}
                smooth={true}
                offset={-10}
                duration={500}
                onClick={() => setIsMenuOpen(false)}
              >
                <li className="font-medium cursor-pointer hover:font-semibold">
                  {item.name}
                </li>
              </LinkScroll>
            ))}
            {/* Adding login and signup to the mobile menu */}
            <li className="font-medium text-[#204AC0] cursor-pointer hover:underline lg:hidden">
              <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                Log in
              </Link>
            </li>
            <li className="font-medium cursor-pointer lg:hidden">
              <button
                className="text-[#204AC0] font-medium hover:underline rounded-xl duration-150"
                onClick={() => {
                  setIsInscritMenuOpenResp(!isInscritMenuOpenResp);
                }}
              >
                Sign up
              </button>
            </li>
            <li className={`${isInscritMenuOpenResp? 'block' : 'hidden'} ml-5`}>
              <ul className="flex flex-col lg:items-start gap-5 lg:gap-10">
                {InscritItems.map((item, index) => (
                  <Link to={`/${item.linkto}`} key={index}>
                    <li
                      className="font-medium cursor-pointer hover:underline"
                      onClick={() => setIsInscritMenuOpen(false)}
                    >
                      {item.name}
                    </li>
                  </Link>
                ))}
              </ul>
            </li>
          </ul>
        </div>
        <div className="lg:flex lg:items-center lg:gap-5 lg:relative hidden">
          <Link to="/login">
            <div className="font-medium p-3 rounded-xl text-[#204AC0] border">
              Log in
            </div>
          </Link>
          <button
            className="text-white font-medium p-3 rounded-xl bg-[#204AC0] hover:bg-[#212f55] duration-150"
            onClick={() => setIsInscritMenuOpen(!isInscritMenuOpen)}
          >
            Sign up
          </button>
          {isInscritMenuOpen && (
            <div className="absolute top-20 right-5 lg:shadow-none bg-white shadow-md rounded-lg p-5">
              <ul className="flex flex-col lg:items-start gap-5 lg:gap-10">
                {InscritItems.map((item, index) => (
                  <Link to={`/${item.linkto}`} key={index}>
                    <li
                      className="font-medium cursor-pointer hover:underline"
                      onClick={() => setIsInscritMenuOpen(false)}
                    >
                      {item.name}
                    </li>
                  </Link>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Header;
