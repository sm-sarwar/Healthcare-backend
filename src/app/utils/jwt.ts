/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-useless-catch */
import jwt,{ JwtPayload, SignOptions, } from "jsonwebtoken"

const createToken = (payload: JwtPayload, Secret: string, {expiresIn}: SignOptions) =>{
    const token = jwt.sign(payload, Secret, {expiresIn})
    return token;
}

const verifyToken = (token: string, Secret: string) =>{
    try{
        const decoded = jwt.verify(token, Secret) as JwtPayload;
        return {
            success: true,
            decoded
        };

    }catch(error: any) {
        return {
            success: false,
            message: error.message,
            error
        }
    }
}

const decodeToken = (token: string) =>{
    const decoded = jwt.decode(token) as JwtPayload;
    return decoded;
}

const getAccessToken = (token: string) =>{
    const decoded = jwt.decode(token) as JwtPayload;
    return decoded?.accessToken;
}


export const jwtUtils = {
    createToken,
    verifyToken,
    decodeToken,
}