//api ke andar kya hoga aur kese hoga usske kam athi hai

const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

async function registerController(req, res) {
const {username, password} = req.body;

    const ifuserExits = await userModel.findOne({
        username
    })

    if(ifuserExits) {
        return res.status(409).json({
            msg:"user Already Exits",
        })
    }

    const  user = await userModel.create({
        username, 
        password: await bcrypt.hash(password, 10)
    })
    
    const token = jwt.sign({
        id:user._id
    },process.env.JWT_SECRET_KEY)

    res.cookie(token, 'token')

    res.status(201).json({
        msg:"user created successfully",
        user
    })
}


async function loginController(req, res) {
    const {username, password} = req.body;

    const user = await userModel.findOne({
        username
    })

    if(!user) {
        return res.status(400).json({
            msg:"user not found"
        })
    }

    const isPasswordExists = bcrypt.compare(password, user.password);

    if(!isPasswordExists) {
        return res.status(400).json({
            msg:"Password Incorrect"
        })
    }

    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET_KEY)

    res.cookie("token", token)

    res.status(200).json({
        msg:"user login successfully",
        user
    })
}

module.exports = {registerController, loginController}