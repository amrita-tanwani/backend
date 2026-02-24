const express = require('express')
const authcontroller = require ("../controllers/auth.controller")

const router = express.Router()

router.get('/register', authcontroller.registerUser )
router.get('/login', authcontroller.loginUser )
router.get('/test', authcontroller.testCookie)

module.exports = router