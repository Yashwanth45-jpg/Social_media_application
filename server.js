require('dotenv').config();
const app = require('./src/app')
const connectDb = require('./src/db/db')


connectDb();
//creating a server
app.listen(3000, ()=>{
    console.log('Server Running at Port 3000')
})