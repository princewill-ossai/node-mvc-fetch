import type { Request, Response, NextFunction } from "express";

const validate = (req: Request, res: Response, next: NextFunction) => {
    const { username } = req.params;

    if (!username || typeof username !== "string") {
        return res.status(400).json({ error: "Invalid username" })

    }
    
    next()

}

export default validate;