const express = require('express')
const cors = require('cors')
const app = express()
const mongoose = require('mongoose')

const userRoute = require('./Routes/userRoutes')

require ('dotenv').config()
const port = process.env.port 

app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cors())

mongoose.connect('mongodb://127.0.0.1:27017/TravelApp')
.then(()=>{
    console.log('the mongo database is conected')
}).catch((err)=>{
    console.log('database error',err)
})

try {
    
    app.use('/',userRoute);
} catch (error) {
    console.log('the error is ',error)
}



app.listen( port, ()=>{console.log('The server is running ')})

