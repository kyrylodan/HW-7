            import { NextFunction, Request, Response } from "express";
import {IChangePassword, ISignIn, IUser} from "../interfaces/user.interface";
import {EmailTypeEnum} from "../enums/email-type.enum";
import {authService} from "../services/auth.servise";
import {emailService} from "../services/email.servise";
import {tokenRepository} from "../repositories/token.repository";
            import {ITokenPayload} from "../interfaces/token.interface";

class AuthController {
    public async signUp(req: Request, res: Response, next: NextFunction) {
        try {
            const dto = req.body as IUser;
            const result = await authService.signUp(dto);
            res.status(201).json(result);
        } catch (e) {
            next(e);
        }
    }

    public async signIn(req: Request, res: Response, next: NextFunction) {
        try {
            const dto = req.body as ISignIn;
            const result = await authService.signIn(dto);
            res.status(201).json(result);
        } catch (e) {
            next(e);
        }
    }

    // Logout одного токена
    public async logout(req: Request, res: Response, next: NextFunction) {
        try {
            const accessToken = res.locals.accessToken;

            await authService.logout(accessToken);

            res.json({ message: "Logged out successfully" });
        } catch (e) {
            next(e);
        }
    }


    // Logout всіх токенів
    public async logoutAll(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = res.locals.jwtPayload.userId;
            await authService.logoutAll(userId);

            res.json({ message: "Logged out from all devices" });
        } catch (e) {
            next(e);
        }
    }

    public async sendVerificationEmail(req: Request, res: Response, next: NextFunction) {
        try {
            const { email } = req.body;
            await authService.sendVerificationEmail(email);
            res.json({ message: "Verification email sent" });
        } catch (e) {
            next(e);
        }
    }
    public async changePassword(req: Request, res: Response, next: NextFunction) {
        try {
            const jwtPayload = res.locals.jwtPayload as ITokenPayload;
            const dto = req.body as IChangePassword;
            await authService.changePassword(jwtPayload, dto);
            res.sendStatus(204);
        }catch (e) {
            next(e);
        }
    }

}

export const authController = new AuthController();
