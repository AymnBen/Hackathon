import { Link } from "react-router-dom";
import { images } from "../constants";
import { Link as LinkScroll } from "react-scroll";

const Header = () => {
  const navItemsInfo = [
    {
      name: "Home",
      linkto: 'home'
    },
    {
      name: "Our Features",
      linkto: 'our features'
    },
    {
      name: "Testimonial",
      linkto: 'testimontial'
    },
    {
      name: "Contact Us",
      linkto: 'contact us'
    }
  ]
  return (
    <section className="w-full">
      <div className="w-3/4 h-32 mx-auto flex justify-between items-center">
        <div className="logo">
          <img src={images.OfpptLogo} className="size-24" alt="" />
        </div>
        <div>
          <ul className="flex items-center gap-20">
            {
              navItemsInfo.map((item, index) => (
                <LinkScroll
                  to={item.linkto}
                  spy={true}
                  smooth={true}
                  offset={-10}
                  duration={500}
                >
                  <li
                    key={index}
                    className="font-medium cursor-pointer hover:font-semibold"
                  >
                    {item.name}
                  </li>
                </LinkScroll>
              ))
            }
          </ul>
        </div>
        <Link to={'/register'}>
          <div className="text-white font-medium p-3 rounded-xl bg-[#204AC0] hover:bg-[#212f55] duration-150">
            Get Started
          </div>
        </Link>
      </div>
    </section>
  )
};

export default Header
