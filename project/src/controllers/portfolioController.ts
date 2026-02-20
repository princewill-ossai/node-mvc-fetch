import type { Request, Response } from "express";
import * as UserModel from "../models/userModel.js"; // Note the .js extension
import { writeFile, readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, "../database/data.json");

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

export const deleteGitHubUser = async (req: Request, res: Response) => {
    const { username } = req.params;

    try {
        const fileContent = await readFile(filePath, "utf8");
        const users = fileContent ? JSON.parse(fileContent) : [];
        const userExists = users.some(
            (user: any) => user.username === username
        );

        if (!userExists) {
            return res.status(404).json({ error: "User not found" });
        }

        const updatedUsers = users.filter(
            (user: any) => user.username !== username
        );

        await writeFile(
            filePath,
            JSON.stringify(updatedUsers, null, 2),
            "utf8"
        );

        return res.status(200).json({
            message: "User deleted successfully",
        });

    } catch (error) { 
        console.error("Delete error:", error);
        return res.status(500).json({
            error: "Internal server error",
        });
    }
  };