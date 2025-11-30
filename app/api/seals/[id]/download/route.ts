import { generateSealDocx } from "@/lib/docx-generator";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

interface Params {
  params: {
    id: string;
  };
}

export async function GET(req: Request, { params }: Params) {
  const { id } = params;

  try {
    const seal = await prisma.stamp.findUnique({
      where: { id: Number(id) },
      include: {
        user: true,
        vehicle: true,
      },
    });

    if (!seal) {
      return NextResponse.json(
        { error: "Selo não encontrado" },
        { status: 404 }
      );
    }

    const { buffer, fileName } = await generateSealDocx({
      rank: seal.user.rank,
      warName: seal.user.warName,
      company: seal.user.omSu,
      number: seal.number,
      plate: seal.vehicle.plate,
      type: seal.vehicle.type,
    });

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "Content-Disposition": `attachment; filename="${fileName}"`,
      },
    });
  } catch (err) {
    console.error("Erro ao gerar download:", err);

    return NextResponse.json(
      { error: "Erro ao gerar arquivo" },
      { status: 500 }
    );
  }
}
