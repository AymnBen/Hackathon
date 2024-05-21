const Etablissement = require('../model/Etablissement');
const User = require('../model/Users'); 
const Region = require('../model/regions'); 
const asyncHandler = require('express-async-handler');
const bcrypt = require('bcryptjs');

//* SignUp
const signUpEtablissement = asyncHandler(async (req, res) => {
    const { nom, email, password, nom_efp, adresse, tel, ville, status, regions_id } = req.body;
  
    const takenEmail = await User.findOne({ email });
    if (takenEmail) {
      return res.status(200).json({ message: "Email has already been taken" });
    }
  
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
  
    // Create User
    const user = await User.create({
      nom,
      email,
      password: hashedPassword
    });
  
    // Add user to the region
    const region = await Region.findById(regions_id);
    if (!region) {
      return res.status(404).json({ message: "Region not found" });
    }
  
    region.users_id.push(user._id);
    await region.save();
  
    // Create Etablissement
    const etablissement = await Etablissement.create({
      email,
      password: hashedPassword,
      nom_efp,
      adresse,
      tel,
      ville,
      status,
      regions_id
    });
  
    if (user && etablissement) {
      res.status(201).json({
        user,
        etablissement,
        region
      });
    } else {
      return res.status(500).json({ message: 'Failed to create user and etablissement' });
    }
  });
  

module.exports = {
  signUpEtablissement
};
