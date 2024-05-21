import { FaRegBuilding } from "react-icons/fa";
import { MdWork, MdSupervisorAccount } from "react-icons/md";
import { RiUserSharedFill } from "react-icons/ri";
import { GiSkills, GiDiploma } from "react-icons/gi";
import { images } from "../constants";
import axios from "axios";
import { useEffect, useState } from "react";

const Sidebar = () => {
  const [role, setRole] = useState('')
  const user = localStorage.getItem('sessionToken').split(',')[1]
  const roleId = user.roles_id
  const fetchRole = async () => {
    try {
      const res = await axios.get('http://localhost:9000/api/roles/getRoleById' + roleId)
      setRole(res.name)
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    fetchRole()
  }, [])
  return (
    <div className="w-3/4 mx-auto h-3/5">
      <div className="w-full">
        <div className="flex justify-center mt-4 mb-28">
          <img src={images.OfpptLogo} className="size-32" alt="" />
        </div>
        <h1 className="font-montserrat font-semibold text-white">MENU</h1>
        <ul className="flex flex-col items-start gap-5 mt-10 w-full text-white">
          {
            role === 'Admin' && <>
              <li className="w-full">
                <a href="#" className="flex items-center gap-3 w-full">
                  <MdSupervisorAccount size={20} />
                  <span>Gestion des formateurs</span>
                </a>
              </li>
              <li className="w-full">
                <a href="#" className="flex items-center gap-3 w-full">
                  <MdWork size={20} />
                  <span>Gestion des entreprises</span>
                </a>
              </li>
              <li className="w-full">
                <a href="#" className="flex items-center gap-3 w-full">
                  <FaRegBuilding size={20} />
                  <span>Gestion des établissements</span>
                </a>
              </li>
              <li className="w-full">
                <a href="#" className="flex items-center gap-3 w-full">
                  <RiUserSharedFill size={20} />
                  <span>Gestion des inertvenats</span>
                </a>
              </li>
              <li className="w-full">
                <a href="#" className="flex items-center gap-3 w-full">
                  <GiSkills size={20} />
                  <span>Gestion des compétences</span>
                </a>
              </li>
              <li className="w-full">
                <a href="#" className="flex items-center gap-3 w-full">
                  <GiDiploma size={20} />
                  <span>Gestion des certifications</span>
                </a>
              </li>
            </>
          }
          {
            role === 'Entreprise' && <>
              <li className="w-full">
                <a href="#" className="flex items-center gap-3 w-full">
                  <MdSupervisorAccount size={20} />
                  <span>Liste offre</span>
                </a>
              </li>

            </>
          }
          {
            role === 'Etablisment' && <>
              <li className="w-full">
                <a href="#" className="flex items-center gap-3 w-full">
                  <MdSupervisorAccount size={20} />
                  <span>Les themes</span>
                </a>
              </li>

            </>
          }
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
