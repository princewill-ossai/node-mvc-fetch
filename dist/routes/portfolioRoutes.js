import { Router } from "express";
import { getGitHubUser } from "../controllers/portfolioController.js";
const router = Router();
const validate = (req, res, next) => {
    const { username } = req.params;
    if (!username || typeof username !== "string") {
        return res.status(400).json({ error: "Invalid username" });
    }
    next();
};
router.get("/portfolio/:username", validate, getGitHubUser);
export default router;
//# sourceMappingURL=portfolioRoutes.js.map