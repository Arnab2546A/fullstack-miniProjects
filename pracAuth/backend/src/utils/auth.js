import jwt from "jsonwebtoken"
import config from "../config/config.js"

const generateTokens=async (userId)=>{
    const accessToken=await jwt.sign(
        {id:userId},
        config.ACCESS_TOKEN,
        {expiresIn:'15min'}
    )

    const refreshToken=await jwt.sign(
        {id:userId},
        config.REFRESH_TOKEN,
        {expiresIn:'7d'}
    )

    return {accessToken,refreshToken}
}

const verifyAccessToken=async (accessToken)=>{
    const decode=await jwt.verify(accessToken,config.ACCESS_TOKEN)
    return decode;
}

export  {generateTokens,verifyAccessToken}