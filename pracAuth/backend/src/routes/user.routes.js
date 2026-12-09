import express from 'express'
import {createUserController,verifyUserController} from '../controllers/user.controllers.js'
const route=express.Router()

route.post('/register',createUserController)
route.get('/me',verifyUserController)
export default route;