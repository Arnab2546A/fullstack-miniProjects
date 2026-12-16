import express from 'express'
import {shortUrlController,getUrlsController,getShortUrlController} from '../controllers/url.controllers.js'
const route=express.Router()

route.post('/api/url',shortUrlController)
route.get('/api/url',getUrlsController)
route.get('/:code',getShortUrlController)
export default route;