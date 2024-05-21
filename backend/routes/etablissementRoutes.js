const express = require('express');
const signUpEtablissement = require('../controller/etablissementController')

const router = express.Router();

router.post('/signup', signUpEtablissement.signUpEtablissement);

module.exports = router;
