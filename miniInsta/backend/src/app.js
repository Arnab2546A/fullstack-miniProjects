import express from 'express'
import routePost from './routes/post.route.js'
const app=express()

app.use('/post',routePost)

export default app;