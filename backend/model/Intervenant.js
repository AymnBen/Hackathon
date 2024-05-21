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
  type: String, // interne or externe
  diplomes: [{ type: Schema.Types.ObjectId, ref: 'Diplome' }],
  certifications: [{ type: Schema.Types.ObjectId, ref: 'Certification' }],
  competences: [{ type: Schema.Types.ObjectId, ref: 'Competence' }]
});

module.exports = mongoose.model('Intervenant', intervenantSchema);