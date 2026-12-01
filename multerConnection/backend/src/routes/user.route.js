const express=require('express')
const {getUserController}=require('../controllers/user.controller')
const upload=require('../config/multer')
const route=express.Router()

route.post('/create',upload.single("profile_pic"),getUserController)

module.exports=route