const express = require ('express')
const usercontroller = require ("../controllers/user.controller")

const router = express.Router()

router.get('/get', usercontroller.getUsers)
router.post('/post' , usercontroller.postUser)
router.patch('/patch',usercontroller.updateUser)
router.patch('/delete',usercontroller.deleteUser)

module.exports = router