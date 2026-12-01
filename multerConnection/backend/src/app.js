const express=require('express')
const userRoute=require('./routes/user.route')
const cors=require('cors')
const app=express()
app.use(cors())
app.use('/user',userRoute)
module.exports=app;