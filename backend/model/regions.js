const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const RegionSchema = new Schema({
  users_id: { type: [mongoose.Schema.Types.ObjectId], ref: 'Users' ,default: []},
  nom_region: { type: String },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Regions', RegionSchema);
