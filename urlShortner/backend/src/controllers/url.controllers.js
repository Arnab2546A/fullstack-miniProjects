import urlModel from '../model/url.model.js'
import generateCode from '../utils/generateCode.js'

const shortUrlController=async (req,res)=>{
    const {url}=req.body

    if(!url){
        return res.status(400).send("empty input")
    }

    if(!url.startsWith('http://')&&!url.startsWith('https://')){
        return res.status(400).send("give valid url")
    }
    const code=generateCode()
    try{
        const newUrl=await urlModel.create({
        originalUrl:url,
        shortCode:code
    })
    res.status(201).json({
        message:"short url created successfully",
        newUrl
    })
    }
    catch(err){
        res.status(500).send("internal server error")
    }
}

const getUrlsController=async (req,res)=>{
    const urls=await urlModel.find()
    try{
        res.status(200).json({
        message:"urls fetched successfully",
        urls
    })
    }
    catch(err){
        res.status(500).send("Internal server error")
    }
    
}

const getShortUrlController=async (req,res)=>{
    const {code}=req.params
    const shortUrl=await urlModel.findOne({
        shortCode:code
    })
    if(!shortUrl){
        return res.status(400).send("URL does not exist")
    }
    res.redirect(302,shortUrl.originalUrl)

    const updateConut=await urlModel.findOneAndUpdate({
        shortCode:code
    },
    {
        $inc:{
            clicks:1
        }
    },
    {
        returnDocument:"after"
    })
}

const deleteShortUrlController=async (req,res)=>{
    const {id}=req.params;
    const url=await urlModel.findById(id);
    if(!url){
        return res.status(400).send("url does not exist")
    }
    await urlModel.findByIdAndDelete(url._id)
    res.status(200).send("url deleted successfully")
}
export {shortUrlController,getUrlsController,getShortUrlController,deleteShortUrlController}