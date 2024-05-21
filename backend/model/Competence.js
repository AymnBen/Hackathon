const mongoose = require('mongoose');

const competenceSchema = new mongoose.Schema({
  intitule: String,
  description: String,
  niveau_maitrise: { type: String, enum: ['débutant', 'intermédiaire', 'expert'] }
});


module.exports = mongoose.model('Competence', competenceSchema);
