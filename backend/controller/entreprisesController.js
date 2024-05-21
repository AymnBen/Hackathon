const User = require('../model/Users');
const Entreprise = require('../model/Entreprises'); // Adjust the path as needed
const asyncHandler = require('express-async-handler');
const bcrypt = require('bcryptjs');

//* SignUp
const SignUp = asyncHandler(async (req, res) => {
  const { nom, email, password, raison, site, representant, telephone1, telephone2, telephone3 } = req.body;
  const roles_id='664ccf111ecf1cfa697566f5';
  // Check if the email is already taken
  const takenEmail = await User.findOne({ email });
  if (takenEmail) {
    return res.status(200).json({ message: "Email has already been taken" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  // Create User
  const user = new User({
    nom,
    email,
    password: hashedPassword,
    roles_id:roles_id
  });
  await user.save();

  // Create Entreprise
  const entreprise = new Entreprise({
    users_id: user._id,
    email,
    password: hashedPassword,
    raison,
    site,
    representant,
    telephone1,
    telephone2,
    telephone3
  });
  await entreprise.save();

  if (user && entreprise) {
    res.status(201).json({
      user,
      entreprise
    });
  } else {
    return res.status(500).json({ message: 'Failed to create user and entreprise' });
  }
});

module.exports = {
  SignUp
};
