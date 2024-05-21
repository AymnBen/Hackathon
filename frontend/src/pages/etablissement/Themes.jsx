import { useEffect, useRef, useState } from "react";
import UserLayout from "../../layouts/UserLayout";
import { FaPen, FaTrash } from "react-icons/fa6";

const Themes = () => {
  const containerRef = useRef(null);
  const [themes, setThemes] = useState({
    domaine: 'test',
    Intitule: 'Test',
    duree: '15 jours',
    statut: 1
  })
  useEffect(() => {
    const containerHeight = containerRef.current.clientHeight;
    const childrenHeight = containerRef.current.scrollHeight;
    if (childrenHeight > containerHeight) {
      containerRef.current.classList.add('overflow-y-scroll');
    } else {
      containerRef.current.classList.remove('overflow-y-scroll');
    }
  }, []);
  return (
    <UserLayout>
      <section className="px-10 mt-10">
        <div className="flex justify-between items-center mt-5 mb-10">
          <h1 className="text-4xl font-bold">Les thémes</h1>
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
                        <th scope="col" className="px-6 py-3 text-start font-semibold">Domaine</th>
                        <th scope="col" className="px-6 py-3 text-start font-semibold">Durée</th>
                        <th scope="col" className="px-6 py-3 text-start font-semibold">Statut</th>
                        <th scope="col" className="px-6 py-3 text-start font-semibold">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{themes.Intitule}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{themes.domaine}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{themes.duree}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{themes.statut === 1 ? 'Disponible': 'Non Disponible'}</td>
                        <td className="px-6 py-4 flex justify-start items-center gap-5 whitespace-nowrap font-medium text-2xl">
                          <button className="text-[#204AC0] text-xl">
                            <FaPen />
                          </button>
                          <button className="text-red-600 text-xl">
                            <FaTrash />
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </UserLayout>
  )
};

export default Themes
