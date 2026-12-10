import userModel from '../model/user.model.js'
import bcrypt from "bcryptjs"
import {generateTokens,verifyAccessToken,verifyRefreshToken} from '../utils/auth.js'
const createUserController=async (req,res)=>{
    const {name,email,password}=req.body;
    try{
         const isUserExists=await userModel.findOne({email});
    if(isUserExists){
        return res.status(401).json({
            message:"user already exists"
        })
    }
    const user=await userModel.create({
        name,
        email,
        passwordHash:await bcrypt.hash(password,10)
    })
    const {accessToken,refreshToken}= generateTokens(user._id)
    const updateUser=await userModel.findByIdAndUpdate(
        user._id,
        {
            refreshToken
        },
        {
            returnDocument:'after'
        }
    )
    res.cookie("refreshToken",
        refreshToken,
        {
            httpOnly:true
        })
        res.status(201).json({
            message:"user created successfully",
            user:updateUser,
            accessToken
        })
    }
    catch(err){
        res.status(500).send("internal server error")
    }
   
}

const verifyUserController=async (req,res)=>{
    try{
        const accessToken=req.headers.authorization.split(" ")[1];
        const userId= verifyAccessToken(accessToken);
        const user=await userModel.findById(userId.id);
        res.status(200).json({
            user
        })
    }
    catch(err){
        res.status(401).send("Invalid or expired access token")
    }
}

const generateNewAccessTokenController=async (req,res)=>{
        const token=req.cookies.refreshToken;
    try{
        const userId=verifyRefreshToken(token);
        const user=await userModel.findById(userId.id);
        if(token!==user.refreshToken){
            const updateUser=await userModel.findByIdAndUpdate(
                user._id,
                {refreshToken:null},
                {returnDocument:'after'}
            );
            res.clearCookie('refreshToken');
            return res.status(401).json({
                message:"unauthorized access",
                updateUser
            })
        }
        const {accessToken,refreshToken}=generateTokens(user._id);
        const updateUser=await userModel.findByIdAndUpdate(
                user._id,
                {refreshToken},
                {returnDocument:'after'}
            );
        res.cookie("refreshToken",refreshToken,{httpOnly:true})
        res.status(201).json({
            message:"tokens updated successfully",
            updateUser,
            accessToken
        })
    }
    catch(err){
        res.status(500).send("invalid or expired token")
    }
}

export {createUserController,verifyUserController,generateNewAccessTokenController}