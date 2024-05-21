const mongoose = require('mongoose');

const diplomeSchema = new mongoose.Schema({
  intitule: String,
  ecole: String,
  annee_obtention: Number,
  niveau: String,
  specialite: String
});


module.exports = mongoose.model('Diplome', diplomeSchema);