import mongoose from "mongoose";


import {authRouter} from "./src/routes/auth.router";
import express, { Request, Response, NextFunction } from "express";
import {ApiError} from "./src/errors/api.error";
import {userRouter} from "./src/routes/user.router";
import {configs} from "eslint-plugin-import";



const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req:Request, res:Response, next:NextFunction) => {
    console.log(`${req.method} - ${req.path}`);
    next();
});

app.use("/auth", authRouter);
app.use("/users", userRouter);

app.use((error: ApiError, req: Request, res: Response, next: NextFunction) => {
    console.error(error);
    res.status(error.status || 500).json({ message: error.message });
});

process.on("uncaughtException", (err) => {
    console.error("uncaughtException", err);
    process.exit(1);
});
console.log("MONGO_URI:", configs.MONGO_URI);
const startServer = async () => {
    try {
        await mongoose.connect(configs.MONGO_URI);


        app.listen(configs.APP_PORT, () => {

        });
    } catch (err) {
        console.error(" Failed to connect to MongoDB:", err);
        process.exit(1);
    }
};

startServer();

