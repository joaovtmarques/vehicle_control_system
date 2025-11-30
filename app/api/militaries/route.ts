import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";

    const where: any = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { warName: { contains: search, mode: "insensitive" } },
        { cpf: { contains: search } },
      ];
    }

    const militaries = await prisma.user.findMany({
      where,
      include: {
        vehicles: true,
        stamps: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ militaries });
  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao buscar militares" },
      { status: 500 }
    );
  }
}
