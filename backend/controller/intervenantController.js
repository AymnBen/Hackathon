const Intervenant = require('../model/Intervenant');
const asyncHandler = require('express-async-handler');

// Create Intervenant
const createIntervenant = asyncHandler(async (req, res) => {
  const { matricule, nom, prenom, email, adresse, telephone, date_naissance, genre, lieu_affectation, type, diplomes, certifications, competences } = req.body;

  const newIntervenant = new Intervenant({
    matricule,
    nom,
    prenom,
    email,
    adresse,
    telephone,
    date_naissance,
    genre,
    lieu_affectation,
    type,
    diplomes,
    certifications,
    competences
  });

  const savedIntervenant = await newIntervenant.save();

  res.status(201).json(savedIntervenant);
});

module.exports = {
  createIntervenant
};
