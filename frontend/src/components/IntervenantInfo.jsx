import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";

const IntervenantInfo = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  const [intervenant, setIntervenant] = useState({
    matricule: 'MAT123',
    nom: 'test',
    prenom: 'test',
    email: 'test@gmail.com',
    adresse: 'test',
    telephone: '0629292929',
    date_naissance: '2001-09-01',
    genre: 'M',
    lieu_affectation: 'Casablanca, Isfo',
    type_intervenant: 'interne',
  });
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
              <p className="text-lg text-[#999999] font-semibold">{intervenant.nom}</p>
            </div>
            <div>
              <label className="text-xl font-medium">Prénom:</label>
              <p className="text-lg text-[#999999] font-semibold">{intervenant.prenom}</p>
            </div>
            <div>
              <label className="text-xl font-medium">Email:</label>
              <p className="text-lg text-[#999999] font-semibold">{intervenant.email}</p>
            </div>
            <div>
              <label className="text-xl font-medium">Matricule:</label>
              <p className="text-lg text-[#999999] font-semibold">{intervenant.matricule} mois</p>
            </div>
            <div>
              <label className="text-xl font-medium">Adresse:</label>
              <p className="text-lg text-[#999999] font-semibold">{intervenant.adresse}</p>
            </div>
            <div>
              <label className="text-xl font-medium">Téléphone:</label>
              <p className="text-lg text-[#999999] font-semibold">{intervenant.telephone}</p>
            </div>
            <div>
              <label className="text-xl font-medium">Date Naissance:</label>
              <p className="text-lg text-[#999999] font-semibold">{intervenant.date_naissance}</p>
            </div>
            <div>
              <label className="text-xl font-medium">Genre:</label>
              <p className="text-lg text-[#999999] font-semibold">{intervenant.genre}</p>
            </div>
            <div>
              <label className="text-xl font-medium">Lieu Affectation:</label>
              <p className="text-lg text-[#999999] font-semibold">{intervenant.lieu_affectation}</p>
            </div>
            <div>
              <label className="text-xl font-medium">Type Intervenant:</label>
              <p className="text-lg text-[#999999] font-semibold">{intervenant.type_intervenant}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntervenantInfo;
