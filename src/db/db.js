const mongoose = require('mongoose')


function ConnectToDb() {
    mongoose.connect(process.env.MONGODB_URL).then(()=>{
        console.log('Connected To DB');
    })
    .catch((err)=>{
        console.log(err)
    })
}


module.exports = ConnectToDb;