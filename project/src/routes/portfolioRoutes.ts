import type { Request, Response, NextFunction } from "express";
import { Router } from "express";
import { getGitHubUser } from "../controllers/portfolioController.js";
import { deleteGitHubUser } from "../controllers/portfolioController.js";

const router = Router();

const validate = (req: Request, res: Response, next: NextFunction) => {
    const { username } = req.params;
    if (!username || typeof username !== "string") {
        return res.status(400).json({ error: "Invalid username" });
    }
    next();
};

router.get("/portfolio/:username", validate, getGitHubUser);
// router.post("/portfolio/:username", validate, getGitHubUser);
router.delete("/portfolio/:username", deleteGitHubUser);
// router.put("/portfolio/:username", validate, getGitHubUser);
// router.patch("/portfolio/:username", validate, getGitHubUser);

export default router;