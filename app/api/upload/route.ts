import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { existsSync } from "fs";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const userId = formData.get("userId") as string;
    const vehicleId = formData.get("vehicleId") as string;
    const docType = formData.get("docType") as string;
    const rank = formData.get("rank") as string;
    const warName = formData.get("warName") as string;

    if (!file) {
      return NextResponse.json(
        { error: "Arquivo não enviado" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const folderPath = path.join(
      process.cwd(),
      "public",
      "uploads",
      "docs",
      `${rank}-${warName}`
    );

    if (!existsSync(folderPath)) {
      await mkdir(folderPath, { recursive: true });
    }

    const fileName = `${docType}_${Date.now()}_${file.name}`;
    const filePath = path.join(folderPath, fileName);

    await writeFile(filePath, buffer);

    const relativePath = `/uploads/docs/${rank}-${warName}/${fileName}`;

    return NextResponse.json({
      success: true,
      path: relativePath,
      filename: fileName,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Erro ao fazer upload" },
      { status: 500 }
    );
  }
}
