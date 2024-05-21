import React from "react";
import { FaTimes } from "react-icons/fa";

const EtabInfo = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex justify-center items-center h-screen px-10 font-poppins cursor-cell">
      <div className="bg-[#fefefe] rounded-lg shadow-md w-2/4 px-10 py-10">
        <div className="w-full h-fit">
          <div className="border-b-[0.5px] border-black pb-3 flex justify-end">
            <button className="size-10 flex items-center justify-center">
              <FaTimes onClick={onClose} className="text-2xl cursor-pointer" />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-20 mt-5">
            <div>
              <label className="text-xl font-medium">Nom:</label>
              <p className="text-lg text-[#999999] font-semibold">{etab.nom}</p>
            </div>
            <div>
              <label className="text-xl font-medium">Email:</label>
              <p className="text-lg text-[#999999] font-semibold">{etab.email}</p>
            </div>
            <div>
              <label className="text-xl font-medium">Npm Efp:</label>
              <p className="text-lg text-[#999999] font-semibold">{etab.nom_efp} mois</p>
            </div>
            <div>
              <label className="text-xl font-medium">Adresse:</label>
              <p className="text-lg text-[#999999] font-semibold">{etab.adresse}</p>
            </div>
            <div>
              <label className="text-xl font-medium">Téléphone 1:</label>
              <p className="text-lg text-[#999999] font-semibold">{etab.telephone1}</p>
            </div>
            <div>
              <label className="text-xl font-medium">Ville:</label>
              <p className="text-lg text-[#999999] font-semibold">{etab.ville}</p>
            </div>
            <div>
              <label className="text-xl font-medium">Status:</label>
              <p className="text-lg text-[#999999] font-semibold">{etab.status}</p>
            </div>
            <div>
              <label className="text-xl font-medium">Regions:</label>
              <p className="text-lg text-[#999999] font-semibold">{etab.regions}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EtabInfo;
