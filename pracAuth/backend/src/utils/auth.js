import jwt from "jsonwebtoken"
import config from "../config/config.js"

const generateTokens= (userId)=>{
    const accessToken= jwt.sign(
        {id:userId},
        config.ACCESS_TOKEN,
        {expiresIn:'15min'}
    )

    const refreshToken= jwt.sign(
        {id:userId},
        config.REFRESH_TOKEN,
        {expiresIn:'7d'}
    )

    return {accessToken,refreshToken}
}

const verifyAccessToken= (accessToken)=>{
    const decode= jwt.verify(accessToken,config.ACCESS_TOKEN)
    return decode;
}

const verifyRefreshToken=(refreshToken)=>{
    const decode = jwt.verify(refreshToken,config.REFRESH_TOKEN)
    return decode;
}

export  {generateTokens,verifyAccessToken,verifyRefreshToken}