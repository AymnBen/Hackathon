const express = require('express');
const entrepriseController = require('../controller/entreprisesController')


const router = express.Router();


router.post('/signup', entrepriseController.SignUp);

module.exports = router;
