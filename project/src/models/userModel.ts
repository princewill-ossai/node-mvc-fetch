import { writeFile, readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, "..", "database", "data.json");

export interface UserData {
    name: string;
    username: string;
    followers: number;
    following: number;
}

export const saveUserToFile = async (userData: UserData) => {
    let dataArray: UserData[] = [];
    try {
        const fileContent = await readFile(filePath, "utf8");
        const parsed = JSON.parse(fileContent);
        dataArray = Array.isArray(parsed) ? parsed : [];
    } catch {
        dataArray = [];
    }

    dataArray.push(userData);
    await writeFile(filePath, JSON.stringify(dataArray, null, 2), "utf8");
};