import fs from "fs/promises";
import path from "path";

const filePath = path.join(process.cwd(), "data", "config.json");

const defaultConfig = {
  title: "My Links",
  logo: "",
  backgroundImage: "",
  backgroundColor: "#f0f0f0",
  textColor: "#000",
  buttonColor: "#007bff",
  links: [],
};

export async function fetchConfig() {
  try {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch {
    return defaultConfig;
  }
}
