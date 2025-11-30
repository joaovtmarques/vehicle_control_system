import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const status = request.nextUrl.searchParams.get("status");

    const seals = await prisma.stamp.findMany({
      where: status ? { status } : undefined,
      orderBy: { generatedAt: "desc" },
      include: {
        user: true,
        vehicle: {
          include: {
            documents: true,
          },
        },
      },
    });

    return NextResponse.json({ seals });
  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao buscar selos" },
      { status: 500 }
    );
  }
}
