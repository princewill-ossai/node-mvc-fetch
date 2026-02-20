import { writeFile, readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, "..", "database", "data.json");
export const saveUserToFile = async (userData) => {
    let dataArray = [];
    try {
        const fileContent = await readFile(filePath, "utf8");
        const parsed = JSON.parse(fileContent);
        dataArray = Array.isArray(parsed) ? parsed : [];
    }
    catch {
        dataArray = [];
    }
    dataArray.push(userData);
    await writeFile(filePath, JSON.stringify(dataArray, null, 2), "utf8");
};
//# sourceMappingURL=userModel.js.map