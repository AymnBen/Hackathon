// src/components/IntervenantModal.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const IntervenantModal = ({ intervenant, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        matricule: '',
        nom: '',
        prenom: '',
        email: '',
        adresse: '',
        telephone: '',
        dateNaissance: '',
        genre: '',
        lieuAffectation: '',
        type: '',
    });

    useEffect(() => {
        if (intervenant) {
            setFormData(intervenant);
        }
    }, [intervenant]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (intervenant) {
            await axios.put(`/api/intervenants/update/${intervenant._id}`, formData);
        } else {
            await axios.post('/api/intervenants/add', formData);
        }
        onSave();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-4 rounded-lg">
                <h2 className="text-xl mb-4">{intervenant ? 'Modifier Intervenant' : 'Ajouter Intervenant'}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-2">
                        <label>Matricule:</label>
                        <input
                            type="text"
                            name="matricule"
                            value={formData.matricule}
                            onChange={handleChange}
                            className="p-2 border rounded w-full"
                        />
                    </div>
                    <div className="mb-2">
                        <label>Nom:</label>
                        <input
                            type="text"
                            name="nom"
                            value={formData.nom}
                            onChange={handleChange}
                            className="p-2 border rounded w-full"
                        />
                    </div>
                    <div className="mb-2">
                        <label>Prénom:</label>
                        <input
                            type="text"
                            name="prenom"
                            value={formData.prenom}
                            onChange={handleChange}
                            className="p-2 border rounded w-full"
                        />
                    </div>
                    <div className="mb-2">
                        <label>Email:</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="p-2 border rounded w-full"
                        />
                    </div>
                    <div className="mb-2">
                        <label>Adresse:</label>
                        <input
                            type="text"
                            name="adresse"
                            value={formData.adresse}
                            onChange={handleChange}
                            className="p-2 border rounded w-full"
                        />
                    </div>
                    <div className="mb-2">
                        <label>Téléphone:</label>
                        <input
                            type="text"
                            name="telephone"
                            value={formData.telephone}
                            onChange={handleChange}
                            className="p-2 border rounded w-full"
                        />
                    </div>
                    <div className="mb-2">
                        <label>Date de Naissance:</label>
                        <input
                            type="date"
                            name="dateNaissance"
                            value={formData.dateNaissance}
                            onChange={handleChange}
                            className="p-2 border rounded w-full"
                        />
                    </div>
                    <div className="mb-2">
                        <label>Genre:</label>
                        <select
                            name="genre"
                            value={formData.genre}
                            onChange={handleChange}
                            className="p-2 border rounded w-full"
                        >
                            <option value="">Sélectionner le genre</option>
                            <option value="homme">Homme</option>
                            <option value="femme">Femme</option>
                            <option value="autre">Autre</option>
                        </select>
                    </div>
                    <div className="mb-2">
                        <label>Lieu d'Affectation:</label>
                        <input
                            type="text"
                            name="lieuAffectation"
                            value={formData.lieuAffectation}
                            onChange={handleChange}
                            className="p-2 border rounded w-full"
                        />
                    </div>
                    <div className="mb-2">
                        <label>Type:</label>
                        <select
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                            className="p-2 border rounded w-full"
                        >
                            <option value="">Sélectionner le type</option>
                            <option value="Debutant">Débutant</option>
                            <option value="interne">Interne</option>
                            <option value="externe">Externe</option>
                        </select>
                    </div>
                    <div className="flex justify-end mt-4">
                        <button onClick={onClose} className="bg-gray-500 text-white p-2 rounded mr-2">Annuler</button>
                        <button type="submit" className="bg-blue-500 text-white p-2 rounded">Sauvegarder</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default IntervenantModal;
