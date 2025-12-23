import {NextFunction, Request, Response} from "express";
import {ApiError} from "../errors/api.error";
import {tokenRepository} from "../repositories/token.repository";

export const checkLogoutToken  = async (req:Request, res:Response, next:NextFunction) => {
    try{
        const header = req.headers.authorization;
        if(!header){
            throw new ApiError("No token provided", 401);
        }
        const accessToken = header.split("Bearer ")[1];
        if(!accessToken){
            throw new ApiError("Invalid token", 401);
        }
        const token = await tokenRepository.findByParams({accessToken} as any);
        if(!token){
            throw new ApiError("Token not found", 401);
        }
        res.locals.accessToken = accessToken;
        next();
    }catch (e) {
        next(e);
    }
};