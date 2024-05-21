import React, { useState } from 'react';
import axios from 'axios';

const IntervenantForm = () => {
    const [intervenant, setIntervenant] = useState({
        matricule: '',
        nom: '',
        prenom: '',
        email: '',
        adresse: '',
        telephone: '',
        date_naissance: '',
        genre: '',
        lieu_affectation: '',
        type_intervenant: 'interne',
    });

    const handleChange = (e) => {
        setIntervenant({ ...intervenant, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // 
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 bg-white rounded shadow-md">
            <div className="mb-4">
                <input type="text" name="matricule" value={intervenant.matricule} onChange={handleChange} placeholder="Matricule" required className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500" />
            </div>
            <div className="mb-4">
                <input type="text" name="nom" value={intervenant.nom} onChange={handleChange} placeholder="Nom" required className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500" />
            </div>
            <div className="mb-4">
                <input type="text" name="prenom" value={intervenant.prenom} onChange={handleChange} placeholder="Prénom" required className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500" />
            </div>
            <div className="mb-4">
                <input type="email" name="email" value={intervenant.email} onChange={handleChange} placeholder="Email" required className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500" />
            </div>
            <div className="mb-4">
                <input type="text" name="adresse" value={intervenant.adresse} onChange={handleChange} placeholder="Adresse" required className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500" />
            </div>
            <div className="mb-4">
                <input type="text" name="telephone" value={intervenant.telephone} onChange={handleChange} placeholder="Téléphone" required className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500" />
            </div>
            <div className="mb-4">
                <input type="date" name="date_naissance" value={intervenant.date_naissance} onChange={handleChange} required className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500" />
            </div>
            <div className="mb-4">
                <select name="genre" value={intervenant.genre} onChange={handleChange} required className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500">
                    <option value="Homme">Homme</option>
                    <option value="Femme">Femme</option>
                    <option value="Autre">Autre</option>
                </select>
            </div>
            <div className="mb-4">
                <input type="text" name="lieu_affectation" value={intervenant.lieu_affectation} onChange={handleChange} placeholder="Lieu d'affectation" required className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500" />
            </div>
            <div className="mb-4">
                <select name="type_intervenant" value={intervenant.type_intervenant} onChange={handleChange} required className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500">
                    <option value="debutant">Débutant</option>
                    <option value="interne">Interne</option>
                    <option value="externe">Externe</option>
                </select>
            </div>
            <button type="submit" className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:bg-blue-600">Ajouter Intervenant</button>
        </form>
    );
};

export default IntervenantForm;
