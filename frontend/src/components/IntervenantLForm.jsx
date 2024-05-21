import React, { useState } from 'react';
import axios from 'axios';

const IntervenantForm = () => {
    const [intervenant, setIntervenant] = useState({});

    const fetchIntervenant = async (id) => {
        try {
            const res = await axios.get('http://localhost:9000/api/intervenant/getByid/' + id)
            setIntervenant(res.data)
            setIsModalOpen(true)
        } catch (error) {
            console.log(error);
        }
    }

    const handleUpdate = async (id) => {
        try {
            const res = await axios.put('http://localhost:9000/api/intervenant/update/' + id)
        } catch (error) {
            console.log(error);
        }
    }

    const handleChange = (e) => {
        setIntervenant({ ...intervenant, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Submit form logic here
    };

    return (
        <div id='auth' className="flex h-screen items-center justify-center font-poppins bg-gray-100">

            <form onSubmit={handleSubmit} className="w-3/4 bg-white p-10 rounded-lg shadow-lg">
                <h1 className="text-2xl font-bold text-center mb-6">Create An account</h1>

                <div className="grid grid-cols-2 gap-6">
                    <div className="mb-4">
                        <label htmlFor="matricule" className="text-gray-700 font-medium mb-1 ml-4">Matricule</label>
                        <input
                            type="text"
                            name="matricule"
                            value={intervenant.matricule}
                            onChange={handleChange}
                            placeholder="Matricule"
                            required
                            className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg outline-none w-full"
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="nom" className="text-gray-700 font-medium mb-1 ml-4">Nom</label>
                        <input
                            type="text"
                            name="nom"
                            value={intervenant.nom}
                            onChange={handleChange}
                            placeholder="Nom"
                            required
                            className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg outline-none w-full"
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="prenom" className="text-gray-700 font-medium mb-1 ml-4">Prénom</label>
                        <input
                            type="text"
                            name="prenom"
                            value={intervenant.prenom}
                            onChange={handleChange}
                            placeholder="Prénom"
                            required
                            className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg outline-none w-full"
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="email" className="text-gray-700 font-medium mb-1 ml-4">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={intervenant.email}
                            onChange={handleChange}
                            placeholder="Email"
                            required
                            className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg outline-none w-full"
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="adresse" className="text-gray-700 font-medium mb-1 ml-4">Adresse</label>
                        <input
                            type="text"
                            name="adresse"
                            value={intervenant.adresse}
                            onChange={handleChange}
                            placeholder="Adresse"
                            required
                            className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg outline-none w-full"
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="telephone" className="text-gray-700 font-medium mb-1 ml-4">Téléphone</label>
                        <input
                            type="text"
                            name="telephone"
                            value={intervenant.telephone}
                            onChange={handleChange}
                            placeholder="Téléphone"
                            required
                            className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg outline-none w-full"
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="date_naissance" className="text-gray-700 font-medium mb-1 ml-4">Date de Naissance</label>
                        <input
                            type="date"
                            name="date_naissance"
                            value={intervenant.date_naissance}
                            onChange={handleChange}
                            required
                            className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg outline-none w-full"
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="genre" className="text-gray-700 font-medium mb-1 ml-4">Genre</label>
                        <select
                            name="genre"
                            value={intervenant.genre}
                            onChange={handleChange}
                            required
                            className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg outline-none w-full"
                        >
                            <option value="Homme">Homme</option>
                            <option value="Femme">Femme</option>
                            <option value="Autre">Autre</option>
                        </select>
                    </div>
                    <div className="mb-4">
                        <label htmlFor="lieu_affectation" className="text-gray-700 font-medium mb-1 ml-4">Lieu d'Affectation</label>
                        <input
                            type="text"
                            name="lieu_affectation"
                            value={intervenant.lieu_affectation}
                            onChange={handleChange}
                            placeholder="Lieu d'affectation"
                            required
                            className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg outline-none w-full"
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="type_intervenant" className="text-gray-700 font-medium mb-1 ml-4">Type d'Intervenant</label>
                        <select
                            name="type_intervenant"
                            value={intervenant.type_intervenant}
                            onChange={handleChange}
                            required
                            className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg outline-none w-full"
                        >
                            <option value="debutant">Débutant</option>
                            <option value="interne">Interne</option>
                            <option value="externe">Externe</option>
                        </select>
                    </div>
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none">Ajouter Intervenant</button>
            </form>
        </div>
    );
};

export default IntervenantForm;
