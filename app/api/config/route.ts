import { NextResponse } from "next/server";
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

async function ensureFileExists() {
  try {
    await fs.access(filePath);
  } catch {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(defaultConfig));
  }
}

export async function GET() {
  await ensureFileExists();
  const data = await fs.readFile(filePath, "utf-8");
  return NextResponse.json(JSON.parse(data));
}

export async function POST(request: Request) {
  const password = request.headers.get("X-Password");
  if (password !== "adminpass") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureFileExists();
  const body = await request.json();
  await fs.writeFile(filePath, JSON.stringify(body, null, 2));
  return NextResponse.json({ success: true });
}
