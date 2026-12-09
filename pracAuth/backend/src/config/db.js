import mongoose from 'mongoose'
import config from './config.js'

const connectDB=async ()=>{
    await mongoose.connect(config.MONGODB_URI)
    console.log("DB Connected")
}

export default connectDB;