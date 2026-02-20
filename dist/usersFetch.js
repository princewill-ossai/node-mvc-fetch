// import express from "express";
// import type { Request, Response, NextFunction } from "express";
// import { writeFile, readFile } from "fs/promises";
// import path from "path";
// import { fileURLToPath } from "url";
export {};
// const app = express();
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);
// const validate = (req: Request, res: Response, next: NextFunction) => {
//     const { username } = req.params;
//     if (!username || typeof username !== "string") {
//         return res.status(400).json({ error: "Invalid username" })
//     }
//     next()
// }
// app.get("/portfolio/:username", validate, async (req: Request, res: Response) => {
//     const { username } = req.params;
//     try {
//         const response = await fetch(`https://api.github.com/users/${username}`);
//         if (!response.ok) {
//             return res.status(400).json({ error: "user not found" })
//         }
//         const data = await response.json()
//         const userData = {
//             name: data.name,
//             username: data.login,
//             followers: data.followers,
//             following: data.following,
//         }
//         res.status(200).json(userData)
//         if (userData) {
//             const filePath = path.join(__dirname, "database", "data.json");
//             const fileContent = await readFile(filePath, "utf8");
//             let dataArray: any[] = [];
//             try {
//                 const parsed = fileContent ? JSON.parse(fileContent) : [];
//                 dataArray = Array.isArray(parsed) ? parsed : [parsed];
//             } catch {
//                 dataArray = [];
//             }
//             dataArray.push(userData);
//             await writeFile(filePath, JSON.stringify(dataArray, null, 2), "utf8");
//             // JSON.stringify([userData], null, 2))
//         }
//     } catch (error) {
//         console.error("Error fetching user data:", error); return res.status(500).json({ error: "Internal server error" })
//     }
// }
// )
// app.listen(3000, () => {
//     console.log("Server is running on port 3000");
// })
//# sourceMappingURL=usersFetch.js.map