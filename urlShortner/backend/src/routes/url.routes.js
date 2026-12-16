import express from 'express'
import {shortUrlController} from '../controllers/url.controllers.js'
const route=express.Router()

route.post('/',shortUrlController)
export default route;