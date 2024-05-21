
import { IoMdSettings } from "react-icons/io";
import { MdNotificationsNone, MdOutlinePowerSettingsNew } from "react-icons/md";
import { images } from "../constants";
import { Link } from "react-router-dom";


const Navbar = () => {
  return (
    <section className="px-10 flex items-center justify-end h-full">
      <div className="flex items-center gap-10">
        <div>
          <button className="text-red-600">
            <MdOutlinePowerSettingsNew size={40} />
          </button>
        </div>
        <div>
          <button>
            <IoMdSettings size={40} />
          </button>
        </div>
        <div>
          <Link to="/profile">
            <img src={images.Pfp1} className="size-12 object-cover rounded-full" alt="" />
          </Link>
        </div>
        <div>
          <button>
            <MdNotificationsNone size={40} />
          </button>
        </div>
        <ul className="notification">
          <li>
            <div>

            </div>
            Vous avez un nouvelle offre
          </li>
          <li></li>
          <li></li>
        </ul>
      </div>
    </section>
  )
};

export default Navbar
