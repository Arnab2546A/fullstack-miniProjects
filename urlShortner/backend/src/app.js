import express from 'express'
import route from './routes/url.routes.js'
const app=express()
app.use(express.json())

app.use('/api/url',route)
export default app;