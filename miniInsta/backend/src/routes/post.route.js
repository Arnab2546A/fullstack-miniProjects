import express from 'express'
import upload from '../config/multer.js'
import {createPostController,getAllPostController} from '../controllers/post.controllers.js'
const route=express.Router()

route.post("/create",upload.single("image"),createPostController)
route.get("/all",getAllPostController)



export default route