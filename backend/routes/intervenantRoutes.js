const express = require('express');
const intervenantController = require('../controller/intervenantController')

const router = express.Router();

router.post('/create', intervenantController.createIntervenant);

module.exports = router;
