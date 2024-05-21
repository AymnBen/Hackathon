const mongoose = require('mongoose');

const entreprisesSchema = new mongoose.Schema({
  users_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Users' },
  raison: String,
  email: String,
  site: String,
  logo: String,
  status: Number,
  created_at: { type: Date, default: Date.now },
  update_at: { type: Date, default: Date.now },
  representant: String,
  telephone1: String,
  telephone2: String,
  telephone3: String
});

module.exports = mongoose.model('Entreprises', entreprisesSchema);
