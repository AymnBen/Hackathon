const User = require('../model/Users');
const Entreprise = require('../model/Entreprises'); // Adjust the path as needed
const asyncHandler = require('express-async-handler');
const bcrypt = require('bcryptjs');

//* SignUp
const SignUp = asyncHandler(async (req, res) => {
  const { nom, email, password, raison, site, representant, telephone1, telephone2, telephone3 } = req.body;
  
  // Check if the email is already taken
  const takenEmail = await User.findOne({ email });
  if (takenEmail) {
    return res.status(200).json({ message: "Email has already been taken" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  // Create Entreprise
  const entreprise = await Entreprise.create({
    email,
    password: hashedPassword,
    raison,
    site,
    representant,
    telephone1,
    telephone2,
    telephone3
  });

  const user = await User.create({
    _id: entreprise._id,
    nom,
    email,
    password: hashedPassword
  });

  if (user) {
    res.status(201).json({
      user,
      entreprise
    });
  } else {
    return res.status(500).json({ message: 'Failed to create user and entreprise' });
  }
});

module.exports = {
  SignUp,
 
};
