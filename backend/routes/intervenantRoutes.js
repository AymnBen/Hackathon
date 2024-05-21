const express = require('express');
const intervenantController = require('../controller/intervenantController')

const router = express.Router();

router.post('/create', intervenantController.createIntervenant);
router.post('/getAll', intervenantController.getIntervenants);
router.delete('/delete/:id', intervenantController.deleteIntervenant);
router.post('/getByid/:id', intervenantController.getIntervenantById);
router.post('/update/:id', intervenantController.updateIntervenant);

module.exports = router;
