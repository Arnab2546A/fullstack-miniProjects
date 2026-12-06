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

const getAllPostController=async (req,res)=>{
    try{
        const posts=await postModel.find();
        if(posts){
            return res.status(200).json({
            message:"posts fetched successfully",
            posts
        })
        }
        else{
            return res.status(200).json({
                message:"there are no posts to fetch"
            })
        }
        
    }
    catch(err){
        return res.status(500).send("no post fetched")
    }
}

export {createPostController,getAllPostController}