import express from 'express'
import {createUserController} from '../controllers/user.controllers.js'
const route=express.Router()

route.post('/register',createUserController)

export default route;