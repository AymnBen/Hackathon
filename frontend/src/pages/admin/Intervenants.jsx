import UserLayout from "../../layouts/UserLayout";
import { FaInfo } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
import etablissementData from "../../data/etablissementData";
import { FaPen, FaTrash } from "react-icons/fa6";
import IntervenantInfo from "../../components/IntervenantInfo";
import axios from "axios";

const Intervenants = () => {
  const containerRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [intervenantModal, setIntervenantModal] = useState(false);

  const [intervenants, setIntervenants] = useState([]);
  const [intervenant, setIntervenant] = useState({});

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

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setIntervenant((prevIntervenant) => ({
      ...prevIntervenant,
      [name]: value,
    }));
  };

  const fetchIntervenants = async () => {
    try {
      const res = await axios.get('http://localhost:9000/api/intervenant/getAll')
      setIntervenant(res.data)
    } catch (error) {
      console.log(error);
    }
  }
  const fetchIntervenant = async (id) => {
    try {
      const res = await axios.get('http://localhost:9000/api/intervenant/getByid/' + id)
      setIntervenant(res.data)
      setIsModalOpen(true)
    } catch (error) {
      console.log(error);
    }
  }




  const handleSubmit = (e) => {
    e.preventDefault();
    setIntervenantModal(false);
  };
  const handleDelete = async (id) => {
    try {
      const res = await axios.get('http://localhost:9000/api/intervenant/delete/' + id)
    } catch (error) {
      console.log(error);
    }
  }


  return (
    <UserLayout>
      <section className="px-10 mt-10">
        <div className="flex justify-between items-center mt-5 mb-10">
          <h1 className="text-4xl font-bold">Liste des intervenants</h1>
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
                        <th scope="col" className="px-6 py-3 text-start font-semibold">Matricule</th>
                        <th scope="col" className="px-6 py-3 text-start font-semibold">Email</th>
                        <th scope="col" className="px-6 py-3 text-start font-semibold">Telephone</th>
                        <th scope="col" className="px-6 py-3 text-start font-semibold">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {
                        intervenants && (
                          intervenants.map((interv, index) => (
                            <tr key={index}>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{interv.nom}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{interv.matricule}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{interv.email}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{interv.telephone}</td>
                              <td className="px-6 py-4 flex justify-start items-center gap-5 whitespace-nowrap font-medium text-2xl">
                                <button className="text-[#00BAAF] text-xl" onClick={()=>fetchIntervenant(id)}>
                                  <FaInfo />
                                </button>
                                <button className="text-[#204AC0] text-xl" onClick={() => setIntervenantModal(!intervenantModal)}>
                                  <FaPen />
                                </button>

                                <button onClick={()=>handleDelete(id)} className="text-red-600 text-xl">
                                  <FaTrash />
                                </button>
                              </td>
                            </tr>
                          ))
                        )
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {intervenantModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-4 rounded-lg">
            <h2 className="text-xl mb-4">Modifier Intervenant</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-5">
              <div className="mb-2">
                <label>Matricule:</label>
                <input
                  type="text"
                  name="matricule"
                  value={intervenant.matricule}
                  onChange={handleChange}
                  className="p-2 border rounded w-full"
                />
              </div>
              <div className="mb-2">
                <label>Nom:</label>
                <input
                  type="text"
                  name="nom"
                  value={intervenant.nom}
                  onChange={handleChange}
                  className="p-2 border rounded w-full"
                />
              </div>
              <div className="mb-2">
                <label>Prénom:</label>
                <input
                  type="text"
                  name="prenom"
                  value={intervenant.prenom}
                  onChange={handleChange}
                  className="p-2 border rounded w-full"
                />
              </div>
              <div className="mb-2">
                <label>Email:</label>
                <input
                  type="email"
                  name="email"
                  value={intervenant.email}
                  onChange={handleChange}
                  className="p-2 border rounded w-full"
                />
              </div>
              <div className="mb-2">
                <label>Adresse:</label>
                <input
                  type="text"
                  name="adresse"
                  value={intervenant.adresse}
                  onChange={handleChange}
                  className="p-2 border rounded w-full"
                />
              </div>
              <div className="mb-2">
                <label>Téléphone:</label>
                <input
                  type="text"
                  name="telephone"
                  value={intervenant.telephone}
                  onChange={handleChange}
                  className="p-2 border rounded w-full"
                />
              </div>
              <div className="mb-2">
                <label>Date de Naissance:</label>
                <input
                  type="date"
                  name="date_naissance"
                  value={intervenant.date_naissance}
                  onChange={handleChange}
                  className="p-2 border rounded w-full"
                />
              </div>
              <div className="mb-2">
                <label>Genre:</label>
                <select
                  name="genre"
                  value={intervenant.genre}
                  onChange={handleChange}
                  className="p-2 border rounded w-full"
                >
                  <option value="M">Homme</option>
                  <option value="F">Femme</option>
                  <option value="A">Autre</option>
                </select>
              </div>
              <div className="mb-2">
                <label>Lieu d'Affectation:</label>
                <input
                  type="text"
                  name="lieu_affectation"
                  value={intervenant.lieu_affectation}
                  onChange={handleChange}
                  className="p-2 border rounded w-full"
                />
              </div>
              <div className="mb-2">
                <label>Type:</label>
                <select
                  name="type_intervenant"
                  value={intervenant.type_intervenant}
                  onChange={handleChange}
                  className="p-2 border rounded w-full"
                >
                  <option value="interne">Interne</option>
                  <option value="externe">Externe</option>
                </select>
              </div>
              <div className="flex justify-end mt-4">
                <button onClick={() => setIntervenantModal(false)} className="bg-gray-500 text-white p-2 rounded mr-2">Annuler</button>
                <button type="submit" className="bg-blue-500 text-white p-2 rounded">Sauvegarder</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {isModalOpen && <IntervenantInfo intervenant={intervenant} isOpen={isModalOpen} onClose={handleCloseModal} />}
    </UserLayout>
  );
};

export default Intervenants;
