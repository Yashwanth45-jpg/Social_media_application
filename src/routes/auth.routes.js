const express = require('express');
const {registerController, loginController} = require('../controllers/auth.controller')

const router  = express.Router()

//routes kon kon se hai vo iskeliye kam athi hai


/*
post -> /posts api
post ->/register
post -> /user [protected]

*/

router.post('/register', registerController)

router.post('/login', loginController)

module.exports = router