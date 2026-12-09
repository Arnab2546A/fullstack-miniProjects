import jwt from "jsonwebtoken"
import config from "../config/config.js"

const generateTokens=async (userId)=>{
    const accessToken=jwt.sign(
        {id:userId},
        config.ACCESS_TOKEN,
        {expiresIn:'15min'}
    )

    const refreshToken=jwt.sign(
        {id:userId},
        config.REFRESH_TOKEN,
        {expiresIn:'7d'}
    )

    return {accessToken,refreshToken}
}

export default generateTokens