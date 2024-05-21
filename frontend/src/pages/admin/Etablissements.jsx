import { FaInfo } from "react-icons/fa";
import UserLayout from "../../layouts/UserLayout";
import { useEffect, useRef, useState } from "react";
import EtabInfo from "../../components/EtabInfo";
import etablissementData from "../../data/etablissementData";
import { FaPen, FaTrash } from "react-icons/fa6";

const Etablissements = () => {
  const containerRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEtab, setSelectedEtab] = useState(null);

  useEffect(() => {
    const containerHeight = containerRef.current.clientHeight;
    const childrenHeight = containerRef.current.scrollHeight;
    if (childrenHeight > containerHeight) {
      containerRef.current.classList.add('overflow-y-scroll');
    } else {
      containerRef.current.classList.remove('overflow-y-scroll');
    }
  }, []);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleEtab = (etab) => {
    setSelectedEtab(etab);
    handleOpenModal();
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEtab(null);
  };

  return (
    <UserLayout>
      <section className="px-10 mt-10">
        <div className="flex justify-between items-center mt-5 mb-10">
          <h1 className="text-4xl font-bold">Liste des établissements</h1>
        </div>
        <div className="my-6 flex items-center justify-center">
          <form action="" className="w-[425px] h-[72px] flex justify-between items-center px-3 border border-[#D6D6D6] rounded-xl bg-[#F6F6F6]">
            <input type="text" placeholder="Tapez quelque chose...." className="outline-none rounded-xl bg-[#F6F6F6] placeholder:text-[#999999] text-black pl-2" />
            <button type="submit" className="p-3 text-white bg-black rounded-xl">Rechercher</button>
          </form>
        </div>
        <div className="p-3 border border-gray-400 rounded-lg max-h-[440px]" ref={containerRef}>
          <div className="flex flex-col">
            <div className="-m-1.5 overflow-x-auto">
              <div className="min-w-full inline-block align-middle">
                <div className="px-2 overflow-hidden">
                  <table className="min-w-full">
                    <thead className="bg-white">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-start font-semibold">Nom</th>
                        <th scope="col" className="px-6 py-3 text-start font-semibold">Addresse</th>
                        <th scope="col" className="px-6 py-3 text-start font-semibold">Email</th>
                        <th scope="col" className="px-6 py-3 text-start font-semibold">Téléphone</th>
                        <th scope="col" className="px-6 py-3 text-start font-semibold">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {etablissementData.map((etab, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{etab.nom}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{etab.adresse}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{etab.email}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{etab.tel}</td>
                          <td className="px-6 py-4 flex justify-start items-center gap-5 whitespace-nowrap font-medium text-2xl">
                            <button className="text-[#00BAAF] text-xl" onClick={() => handleEtab(etab)}>
                              <FaInfo />
                            </button>
                            <button className="text-[#204AC0] text-xl" onClick={() => handleEtab(etab)}>
                              <FaPen />
                            </button>
                            <button className="text-red-600 text-xl" onClick={() => handleEtab(etab)}>
                              <FaTrash />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
        {isModalOpen && <EtabInfo etab={selectedEtab} isOpen={isModalOpen} onClose={handleCloseModal} />}
      </section>
    </UserLayout>
  );
};

export default Etablissements;
