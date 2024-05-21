import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";
import { images } from "../constants";

const Footer = () => {
  return (
    <footer className="w-full border-t-2 mt-4">
      <div className="w-3/4 h-32 mx-auto flex justify-between items-center">
        <div className="logo">
          <img src={images.OfpptLogo} className="size-24" alt="" />
        </div>
        <div className="copyright">
        © Copyright 2024 All rights reserved
      </div>
        <div className="flex items-center gap-3 text-4xl text-[#1d4ed8]">
          <FaFacebook/>
          <FaTwitter/>
          <FaLinkedin/>
        </div>
      </div>
    </footer>
  )
};

export default Footer
