import express, { Request, Response } from "express";
import { getHealth } from "./controllers/health.controller";
import { validateApiKey } from "./middlewares/api-key.middleware";

const app = express();

app.get("/health", getHealth);

app.get("/api", (_req: Request, res: Response) => {
    res.status(200).json({
        message: "API is working"
    });
});

app.get("/api/protected", validateApiKey, (_req:Request, res: Response) => {
    res.status(200).json({
        message: "Access granted"
    })
})

export default app;