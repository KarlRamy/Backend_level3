import { Request, Response, NextFunction } from "express";

export const validateApiKey = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const apiKey = req.headers["x-api-key"];

    if (apiKey !== "secret123") {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }
    next();
}
