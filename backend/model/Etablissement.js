const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const EtablissementSchema = new Schema({
  users_id: { type: Schema.Types.ObjectId, ref: 'Users' },
  regions_id: { type: Schema.Types.ObjectId, ref: 'Regions' },
  nom_efp: { type: String, required: true },
  adresse: { type: String },
  tel: { type: String,required: true },
  email: {type:String,required: true},
  password: { type: String, required: true },
  ville: { type: String },
  status: { type: String },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Etablissements', EtablissementSchema);
