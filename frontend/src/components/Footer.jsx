import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";
import { images } from "../constants";

const Footer = () => {
  return (
    <footer className="w-full border-t-2 mt-4 py-4">
      <div className="w-11/12 lg:w-3/4 mx-auto flex flex-col lg:flex-row justify-between items-center gap-4">
        <div className="logo">
          <img src={images.OfpptLogo} className="w-24 h-auto" alt="OFPTP Logo" />
        </div>
        <div className="copyright text-center lg:text-left">
          © Copyright 2024 All rights reserved
        </div>
        <div className="flex items-center gap-3 text-2xl lg:text-4xl text-[#1d4ed8]">
          <FaFacebook />
          <FaTwitter />
          <FaLinkedin />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
