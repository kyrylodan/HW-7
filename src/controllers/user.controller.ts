import { Request, Response, NextFunction } from "express";
import {userService} from "../services/user.servise";
import {IUser} from "../interfaces/user.interface";
class UserController {
public async getList(
    req: Request,
    res: Response,
    next: NextFunction
){
    try{
        const user = await userService.getList();
        res.json(user);
    }catch (e) {
        next(e);
    }
}

public async getById(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try{
        const userId = req.params.id;
        const result = await userService.getById(userId as string);
        res.json(result);
    }catch (e) {
        next(e);
    }
}
public async getMe(
    req: Request<{ userId: string }>,
    res: Response,
    next: NextFunction
) {
    try{
        const userId = req.params.userId;
        const result = await userService.getById(userId);
        res.json(result);
    }catch (e) {
        next(e);
    }
}
public async updateMe(
    req: Request<{ userId: string }>,
    res: Response,
    next: NextFunction
    ) {
        try {
            const userId = req.params.userId;
            const dto = req.body as Partial<IUser>;
            const result = await userService.updateById(userId, dto);
            res.json(result);
        } catch (e) {
            next(e);
        }
    }
public async deleteMe(
    req: Request<{ userId: string }>,
    res: Response,
    next: NextFunction
){
    try{
        const userId = req.params.userId;
        await userService.deleteById(userId);
        res.sendStatus(204);
    }catch (e) {
        next(e);
    }
}
}
export const userController = new UserController();
