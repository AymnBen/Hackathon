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

//* Get all Intervenants
const getIntervenants = asyncHandler(async (req, res) => {
    const intervenants = await Intervenant.find().populate('diplomes').populate('certifications').populate('competences');
    res.status(200).json(intervenants);
  });
  
  //* Get single Intervenant
  const getIntervenantById = asyncHandler(async (req, res) => {
    const intervenant = await Intervenant.findById(req.params.id).populate('diplomes').populate('certifications').populate('competences');
    if (intervenant) {
      res.status(200).json(intervenant);
    } else {
      res.status(404).json({ message: 'Intervenant not found' });
    }
  });
  
  const updateIntervenant = asyncHandler(async (req, res) => {
    const { matricule, nom, prenom, email, adresse, telephone, date_naissance, genre, lieu_affectation, type, diplomes, certifications, competences } = req.body;
    
    const intervenant = await Intervenant.findById(req.params.id);
    
    if (intervenant) {
      intervenant.set({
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
  
      const updatedIntervenant = await intervenant.save();
      res.status(200).json(updatedIntervenant);
    } else {
      res.status(404).json({ message: 'Intervenant not found' });
    }
  });
  
  
  //* Delete Intervenant
  const deleteIntervenant = asyncHandler(async (req, res) => {
    const intervenant = await Intervenant.findById(req.params.id);
  
    if (intervenant) {
      await intervenant.remove();
      res.status(200).json({ message: 'Intervenant removed' });
    } else {
      res.status(404).json({ message: 'Intervenant not found' });
    }
  });

module.exports = {
  createIntervenant,
  getIntervenants,
  getIntervenantById,
  updateIntervenant,
  deleteIntervenant
};
