const express = require('express');
const mongoose = require("mongoose");
const app = express()
app.use(express.json());
require('dotenv').config()

const productRouter = require('./routers/product-router')

app.use('/product', productRouter)

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    
    console.log("Connected to MongoDB")
})
.catch((err)=>{
    console.log("Error connecting to MongoDB:")
})


 
app.listen(process.env.PORT,()=>{
    console.log("Server has started on port")
})
