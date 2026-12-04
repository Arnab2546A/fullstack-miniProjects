import express from 'express'

const route=express.Router()

route.post("/create",createPostController)




export default route