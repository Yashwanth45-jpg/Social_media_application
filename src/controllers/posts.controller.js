// const postModel = require('../models/post.model')
const postModel = require('../models/post.model');
const generateCaption = require('../service/ai.service');
const uploadfile = require('../service/storage.service');
const {v4 : uuidv4} = require('uuid') 

async function postController(req, res) {
    const file = req.file;

    console.log('file Recived', file)

    const base64Image = new Buffer.from(file.buffer).toString('base64')
    //is ke ander pure file ka data ane wala hai aur ye file mujhe ai ko aur batana hai is file ka app mujhe 
    //caption generate karke do

    const caption = await generateCaption(base64Image)
    const result = await uploadfile(file.buffer, `${uuidv4()}`)
    // const result = await uploadfile(file.buffer, `${uuidv4()}`);

    const post = await postModel.create({
        caption: caption,
        image: result.url,
        user:req.user._id
    })

    res.status(201).json({
        msg:"Post created Successfully",
        post
    })
}

module.exports = {postController};