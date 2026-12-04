import express from 'express'
import upload from '../config/multer.js'
const route=express.Router()

route.post("/create",upload.single("image"),createPostController)




export default route