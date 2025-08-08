const express = require('express')
const multer = require('multer')
const router = express.Router();
const authMiddleware = require('../middlewares/auth.middleware')
const {postController}  = require('../controllers/posts.controller')


const upload = multer({storage:multer.memoryStorage()})

//authMiddleware -> router middleware
router.post('/',authMiddleware /* req.user = user data found from the decode */  , upload.single("image"),postController);


//backend koi bhi file padnahi saktha iskeliye hame multer ki jarurat padthi hai


module.exports = router;