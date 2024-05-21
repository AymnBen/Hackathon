const express = require('express');
const regionController= require('../controller/regionController');

const router = express.Router();

router.post('/createRegion', regionController.createRegion);
router.get('/getRegions', regionController.getRegions);
router.get('/getRegionById/:id', regionController.getRegionById);
router.put('/updateRegion/:id', regionController.updateRegion);
router.delete('/deleteRegion/:id', regionController.deleteRegion);

module.exports = router;
