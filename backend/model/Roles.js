const mongoose = require('mongoose');

const rolesSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
    
  },
  guard_name: { 
    type: String, 
    required: true 
    
  },
  created_at: { 
    type: Date, 
    default: Date.now 
    
  },
  updated_at: { 
    type: Date, 
    default: Date.now 
    
  }
});

module.exports = mongoose.model('Roles', rolesSchema);

