const Etablissement = require('../model/Etablissement');
const User = require('../model/Users'); 
const Region = require('../model/regions'); 
const asyncHandler = require('express-async-handler');
const bcrypt = require('bcryptjs');

//* SignUp
const signUpEtablissement = asyncHandler(async (req, res) => {
    const { nom, email, password, nom_efp, adresse, tel, ville, status, regions_id } = req.body;
    const roles_id='664ccf511ecf1cfa697566f9';
    const takenEmail = await User.findOne({ email });
    if (takenEmail) {
      return res.status(200).json({ message: "Email has already been taken" });
    }
  
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
  
    // Create User
    const user = new User({
      nom,
      email,
      password: hashedPassword,
      roles_id:roles_id
    });
    await user.save();
  
    // Add user to the region
    const region = await Region.findById(regions_id);
    if (!region) {
      return res.status(404).json({ message: "Region not found" });
    }
  
    region.users_id.push(user._id);
    await region.save();
  
    // Create Etablissement
    const etablissement = new Etablissement({
      users_id: user._id, // Assuming this is the correct field to store the user ID in Etablissement
      email,
      password: hashedPassword,
      nom_efp,
      adresse,
      tel,
      ville,
      status,
      regions_id
    });
    await etablissement.save();

    // Update Region with user ID
    region.users_id.push(user._id);
    await region.save();
  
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
