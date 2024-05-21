const mongoose = require('mongoose');

const certificationSchema = new mongoose.Schema({
  code: String,
  intitule: String,
  type: String,
  domaine: String,
  organisme: String,
  date_obtention: Date
});


module.exports = mongoose.model('Certification', certificationSchema);
