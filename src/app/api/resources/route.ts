import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import fs from "fs";
import path from "path";
import { Resource } from "@/types";
import { deleteFromR2 } from "@/lib/r2";
import { requireAuth } from "@/lib/auth";

const dataFile = path.join(process.cwd(), "data", "resources.json");

const seedResources: Resource[] = [];

function ensureDataFile() {
  const dir = path.dirname(dataFile);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify(seedResources, null, 2), "utf8");
  }
}

function readResources(): Resource[] {
  ensureDataFile();
  try {
    const data = JSON.parse(fs.readFileSync(dataFile, "utf8"));
    if (!Array.isArray(data) || data.length === 0) return [];
    return data;
  } catch {
    return [];
  }
}

function writeResources(resources: Resource[]) {
  ensureDataFile();
  fs.writeFileSync(dataFile, JSON.stringify(resources, null, 2), "utf8");
}

export async function GET() {
  const resources = readResources();
  resources.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  return NextResponse.json(resources);
}

export async function POST(request: NextRequest) {
  const authError = requireAuth(request);
  if (authError) return authError;

  try {
    const body = await request.json();
    const { title, description, category, size, r2Key, fileName, date, tags } = body;

    if (!title || !description || !category) {
      return NextResponse.json(
        { error: "名称、描述和分类不能为空" },
        { status: 400 }
      );
    }

    if (!r2Key) {
      return NextResponse.json(
        { error: "请先上传文件" },
        { status: 400 }
      );
    }

    const resources = readResources();
    const newResource: Resource = {
      id: Date.now().toString(),
      title,
      description,
      category,
      size: size || "",
      r2Key,
      fileName: fileName || "",
      date: date || new Date().toISOString().split("T")[0],
      tags: tags || [],
    };

    resources.push(newResource);
    writeResources(resources);

    revalidatePath("/", "layout");

    return NextResponse.json(newResource, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const authError = requireAuth(request);
  if (authError) return authError;

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "缺少资源 ID" }, { status: 400 });
    }

    const resources = readResources();
    const resource = resources.find((r) => r.id === id);

    if (!resource) {
      return NextResponse.json({ error: "资源不存在" }, { status: 404 });
    }

    if (resource.r2Key) {
      try {
        await deleteFromR2(resource.r2Key);
      } catch (e) {
        console.error("R2 删除失败:", e);
      }
    }

    const filtered = resources.filter((r) => r.id !== id);
    writeResources(filtered);

    revalidatePath("/", "layout");

    return NextResponse.json({ success: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
