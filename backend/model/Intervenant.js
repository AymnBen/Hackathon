const mongoose = require('mongoose');

const intervenantSchema = new mongoose.Schema({
  matricule: String,
  nom: String,
  prenom: String,
  email: String,
  adresse: String,
  telephone: String,
  date_naissance: Date,
  genre: String,
  lieu_affectation: String,
  type: String, 
  diplomes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Diplome' }],
  certifications: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Certification' }],
  competences: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Competence' }]
});

module.exports = mongoose.model('Intervenant', intervenantSchema);