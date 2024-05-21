import { useEffect, useState } from "react";
import DefaultLayout from "../../layouts/DefaultLayout";
import ContactUs from "./container/ContactUs";
import Home from "./container/Home";
import OurFeatures from "./container/OurFeatures";
import Testimonials from "./container/Testimonials";
import { FaArrowUp, FaQq } from "react-icons/fa";
import FAQs from "./container/FAQs";

const HomePage = () => {
  const [backToTop, setBackToTop] = useState(false)
  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 100) {
        setBackToTop(true)
      } else {
        setBackToTop(false)
      }
    })
  }, [])

  const scrollUp = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    })
  }

  return (
    <DefaultLayout>
      <Home />
      <OurFeatures />
      <Testimonials />
      <FAQs />
      <ContactUs />
      {
        backToTop && <button onClick={scrollUp} className="fixed bottom-12 bg-[#1B1B1B] size-12 rounded-lg flex items-center justify-center right-12">
        <FaArrowUp className="text-2xl text-white"/>
      </button>
      }
    </DefaultLayout>
  )
};

export default HomePage