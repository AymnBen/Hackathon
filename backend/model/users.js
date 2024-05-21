const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema({
  // roles_id: { 
  //   type: Schema.Types.ObjectId, 
  //   ref: 'Roles' 
  // },
  nom:{ 
    type: String, 
    required: true, 
  },
  email: { 
    type: String, 
    required: true, 
    maxlength: 255 
  },
  password: { 
    type:String,
    required:true 

  },
  remember_token: { 
    type: String, 
    maxlength: 100 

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

module.exports = mongoose.model('Users', UserSchema);
