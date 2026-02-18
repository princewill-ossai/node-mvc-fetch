import type { Request, Response } from "express";
import * as UserModel from "../models/userModel.js"; // Note the .js extension

export const getGitHubUser = async (req: Request, res: Response) => {
    const { username } = req.params;

    try {
        const response = await fetch(`https://api.github.com/users/${username}`);
        if (!response.ok) return res.status(404).json({ error: "User not found" });

        
        const data = await response.json();
        const userData: UserModel.UserData = {
            name: data.name,
            username: data.login,
            followers: data.followers,
            following: data.following,
        };

        await UserModel.saveUserToFile(userData);
        return res.status(200).json(userData);
    } catch (error) {
        return res.status(500).json({ error: "Internal server error" });
    }
};