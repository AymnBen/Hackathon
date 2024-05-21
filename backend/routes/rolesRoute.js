const express = require('express')
const roleController = require('../controller/rolesController')

const router = express.Router();


// Create a new role
router.post('/createRole', roleController.createRole);

// Get all roles
router.get('/getRoles', roleController.getRoles);

// Get a single role by ID
router.get('/getRoleById/:id', roleController.getRoleById);



module.exports = router;
