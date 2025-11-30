import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { validateCPF, validateEmail, validatePhone } from "@/lib/validations";
import { generateSealDocx } from "@/lib/docx-generator";
import fs from "fs/promises";
import path from "path";
import { Rank } from "@prisma/client";

export const dynamic = "force-dynamic";

const uploadDir = path.join(process.cwd(), "public/uploads");
async function ensureUploadDir() {
  await fs.mkdir(uploadDir, { recursive: true });
}

export async function POST(request: NextRequest) {
  try {
    await ensureUploadDir();

    const formData = await request.formData();

    const name = formData.get("name") as string;
    const warName = formData.get("warName") as string;
    const omSu = formData.get("omSu") as string;
    const cpf = formData.get("cpf") as string;
    const phone = formData.get("phone") as string;
    const email = formData.get("email") as string;
    const rankString = formData.get("rank") as string;
    const rank = rankString as Rank;

    const vehicleModel = formData.get("vehicleModel") as string;
    const plate = formData.get("plate") as string;
    const color = formData.get("color") as string;
    const vehicleType = formData.get("vehicleType") as string;
    const licenseExpiration = formData.get("licenseExpiration") as string;
    const registrationYear = formData.get("registrationYear") as string;

    const files = formData.getAll("documents") as File[];

    if (!validateCPF(cpf))
      return NextResponse.json({ error: "CPF inválido" }, { status: 400 });
    if (email && !validateEmail(email))
      return NextResponse.json({ error: "E-mail inválido" }, { status: 400 });
    if (phone && !validatePhone(phone))
      return NextResponse.json({ error: "Telefone inválido" }, { status: 400 });

    let user = await prisma.user.findUnique({ where: { cpf } });

    if (!user) {
      user = await prisma.user.create({
        data: { name, warName, rank, omSu, cpf, phone, email },
      });
    }

    const vehicleExists = await prisma.vehicle.findUnique({
      where: { plate },
    });

    if (vehicleExists) {
      return NextResponse.json(
        { error: "Este veículo já está cadastrado" },
        { status: 400 }
      );
    }

    const vehicle = await prisma.vehicle.create({
      data: {
        model: vehicleModel,
        plate,
        color,
        type: vehicleType,
        licenseExpirationDate: new Date(licenseExpiration),
        registrationExpirationDate: new Date(`${registrationYear}-12-31`),
        userId: user.id,
      },
    });

    const userFolder = path.join(uploadDir, user.name.replace(/\s+/g, "-"));

    await fs.mkdir(userFolder, { recursive: true });

    const savedDocuments: any[] = [];

    for (const file of files) {
      const bytes = Buffer.from(await file.arrayBuffer());
      const fileName = `${Date.now()}-${file.name}`;
      const filePath = path.join(userFolder, fileName);

      await fs.writeFile(filePath, bytes);

      savedDocuments.push({
        path: `/uploads/${user.name.replace(/\s+/g, "-")}/${fileName}`,
        vehicleId: vehicle.id,
        userId: user.id,
        filename: file.name,
        docType: "generic",
      });
    }

    if (savedDocuments.length > 0) {
      await prisma.document.createMany({ data: savedDocuments });
    }

    const lastStamp = await prisma.stamp.findFirst({
      orderBy: { number: "desc" },
    });

    const sealNumber = lastStamp ? lastStamp.number + 1 : 1;

    const docxPath = await generateSealDocx({
      rank,
      warName,
      company: omSu,
      number: sealNumber.toString(),
      plate,
      type: vehicleType as "carro" | "moto",
    });

    const stamp = await prisma.stamp.create({
      data: {
        number: sealNumber.toString(),
        userId: user.id,
        vehicleId: vehicle.id,
        status: "pending",
      },
    });

    return NextResponse.json({
      success: true,
      stamp,
      message: "Cadastro realizado com sucesso! Aguarde aprovação.",
    });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Erro ao processar cadastro" },
      { status: 500 }
    );
  }
}
