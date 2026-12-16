import express from 'express'
import {shortUrlController,getUrlsController} from '../controllers/url.controllers.js'
const route=express.Router()

route.post('/',shortUrlController)
route.get('/',getUrlsController)
export default route;