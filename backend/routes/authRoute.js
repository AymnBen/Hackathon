const express = require('express')
const authController = require('../controller/userController')


const router = express.Router()

router.post('/signup', authController.SignUp)
router.post('/login', authController.Login)

// router.post('/update-password/:id', authController.updatePassword);


module.exports = router