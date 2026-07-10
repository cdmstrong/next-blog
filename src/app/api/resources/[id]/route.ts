import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import fs from "fs";
import path from "path";
import { Resource } from "@/types";
import { deleteFromR2 } from "@/lib/r2";
import { requireAuth } from "@/lib/auth";

const dataFile = path.join(process.cwd(), "data", "resources.json");

function readResources(): Resource[] {
  try {
    if (!fs.existsSync(dataFile)) return [];
    return JSON.parse(fs.readFileSync(dataFile, "utf8"));
  } catch {
    return [];
  }
}

function writeResources(resources: Resource[]) {
  const dir = path.dirname(dataFile);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(dataFile, JSON.stringify(resources, null, 2), "utf8");
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const resources = readResources();
  const resource = resources.find((r) => r.id === id);

  if (!resource) {
    return NextResponse.json({ error: "资源不存在" }, { status: 404 });
  }
  return NextResponse.json(resource);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = requireAuth(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    const body = await request.json();
    const { title, description, category, size, r2Key, fileName, date, tags } = body;

    const resources = readResources();
    const index = resources.findIndex((r) => r.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "资源不存在" }, { status: 404 });
    }

    const oldR2Key = resources[index].r2Key;

    resources[index] = {
      ...resources[index],
      title: title ?? resources[index].title,
      description: description ?? resources[index].description,
      category: category ?? resources[index].category,
      size: size ?? resources[index].size,
      r2Key: r2Key ?? resources[index].r2Key,
      fileName: fileName ?? resources[index].fileName,
      date: date ?? resources[index].date,
      tags: tags ?? resources[index].tags,
    };

    if (r2Key && oldR2Key && r2Key !== oldR2Key) {
      try {
        await deleteFromR2(oldR2Key);
      } catch (e) {
        console.error("旧文件删除失败:", e);
      }
    }

    writeResources(resources);

    revalidatePath("/", "layout");

    return NextResponse.json(resources[index]);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = requireAuth(request);
  if (authError) return authError;

  try {
    const { id } = await params;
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
