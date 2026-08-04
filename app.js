const express = require('express');
const app = express()
app.use(express.json());
require('dotenv').config()

const productRouter = require('./routers/product-router')

app.use('/products', productRouter)



 
app.listen(process.env.PORT,()=>{
    console.log("Server has started on port")
})
