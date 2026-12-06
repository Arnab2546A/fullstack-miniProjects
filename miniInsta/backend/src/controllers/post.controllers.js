import postModel from '../models/post.model.js'
import sendFiles from '../service/storage.service.js'

const createPostController=async (req,res)=>{
    try{
    const {caption}=req.body;
    const file=req.file;
    console.log(caption);
    console.log(file);
    if(!caption || !file){
        return res.status(400).send("file required")
    }
    const getFileUrl=await sendFiles(file.buffer,file.originalname)
    console.log(getFileUrl.url)
    if(getFileUrl.url){
        try{
        const data=await postModel.create({
        caption,
        image:getFileUrl.url
    })
       return res.status(201).json({
        message:"post is created",
        data
    })
        }
        catch(err){
            return res.status(500).send("post not saved")
        }
    }
    }
    catch(err){
        console.log(err)
        res.status(500).send(err)
    }
}

export {createPostController}