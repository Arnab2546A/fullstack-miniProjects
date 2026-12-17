import express from 'express'
import {shortUrlController,getUrlsController,getShortUrlController,deleteShortUrlController} from '../controllers/url.controllers.js'
const route=express.Router()

route.post('/api/url',shortUrlController)
route.get('/api/url',getUrlsController)
route.get('/:code',getShortUrlController)
route.delete('/api/:id',deleteShortUrlController)
export default route;