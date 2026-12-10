import express from 'express'
import {createUserController,verifyUserController,generateNewAccessTokenController} from '../controllers/user.controllers.js'
const route=express.Router()

route.post('/register',createUserController)
route.get('/me',verifyUserController)
route.post('/refresh',generateNewAccessTokenController)
export default route;