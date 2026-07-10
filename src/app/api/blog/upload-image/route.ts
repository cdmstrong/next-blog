import { NextRequest, NextResponse } from "next/server";
import { uploadToR2, generateBlogImageKey, isR2Configured, getR2PublicUrl } from "@/lib/r2";
import { requireAuth } from "@/lib/auth";

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "image/svg+xml",
  "image/bmp",
  "image/avif",
];

const MAX_SIZE = 10 * 1024 * 1024;

export async function POST(request: NextRequest) {
  const authError = requireAuth(request);
  if (authError) return authError;

  if (!isR2Configured()) {
    return NextResponse.json(
      { error: "R2 未配置，请检查环境变量" },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "未找到文件" }, { status: 400 });
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: `不支持的文件类型: ${file.type}，仅支持图片格式` },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: "文件大小超过 10MB 限制" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const key = generateBlogImageKey(file.name);

    await uploadToR2(key, buffer, file.type);

    const url = getR2PublicUrl(key);

    return NextResponse.json({
      url,
      key,
      fileName: file.name,
      size: file.size,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "上传失败";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
