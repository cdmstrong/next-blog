import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { getPresignedDownloadUrl, isR2Configured } from "@/lib/r2";
import { Resource } from "@/types";

const dataFile = path.join(process.cwd(), "data", "resources.json");

function readResources(): Resource[] {
  try {
    if (!fs.existsSync(dataFile)) return [];
    return JSON.parse(fs.readFileSync(dataFile, "utf8"));
  } catch {
    return [];
  }
}

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".bmp", ".ico"]);

function isImageFile(fileName: string): boolean {
  const ext = path.extname(fileName).toLowerCase();
  return IMAGE_EXTENSIONS.has(ext);
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isR2Configured()) {
    return NextResponse.json(
      { error: "R2 未配置" },
      { status: 500 }
    );
  }

  const { id } = await params;
  const resources = readResources();
  const resource = resources.find((r) => r.id === id);

  if (!resource) {
    return NextResponse.json({ error: "资源不存在" }, { status: 404 });
  }

  if (!resource.r2Key) {
    return NextResponse.json({ error: "资源未关联文件" }, { status: 400 });
  }

  try {
    const url = await getPresignedDownloadUrl(resource.r2Key, resource.fileName);

    if (isImageFile(resource.fileName)) {
      const response = await fetch(url);
      if (!response.ok) {
        return NextResponse.json({ error: "下载文件失败" }, { status: 502 });
      }

      const body = await response.arrayBuffer();
      const encodedFileName = encodeURIComponent(resource.fileName);

      return new NextResponse(body, {
        status: 200,
        headers: {
          "Content-Type": response.headers.get("content-type") || "application/octet-stream",
          "Content-Disposition": `attachment; filename="${encodedFileName}"; filename*=UTF-8''${encodedFileName}`,
          "Content-Length": String(body.byteLength),
          "Cache-Control": "private, max-age=3600",
        },
      });
    }

    return NextResponse.redirect(url, 302);
  } catch (err) {
    const message = err instanceof Error ? err.message : "生成下载链接失败";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
