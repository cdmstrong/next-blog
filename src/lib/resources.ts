import fs from "fs";
import path from "path";
import { Resource } from "@/types";

const dataFile = path.join(process.cwd(), "data", "resources.json");

export function getAllResources(): Resource[] {
  try {
    if (!fs.existsSync(dataFile)) return [];
    const resources: Resource[] = JSON.parse(
      fs.readFileSync(dataFile, "utf8")
    );
    if (!Array.isArray(resources)) return [];
    return resources.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  } catch {
    return [];
  }
}

export function getResourceById(id: string): Resource | null {
  return getAllResources().find((r) => r.id === id) || null;
}

export function getAllCategories(): string[] {
  const categories = new Set<string>();
  getAllResources().forEach((r) => categories.add(r.category));
  return Array.from(categories).sort();
}
