import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const seal = await prisma.stamp.findUnique({
      where: { id: parseInt(params.id) },
      include: {
        user: true,
        vehicle: {
          include: {
            documents: true,
          },
        },
      },
    });

    if (!seal) {
      return NextResponse.json(
        { error: "Selo não encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json({ seal });
  } catch (error) {
    return NextResponse.json({ error: "Erro ao buscar selo" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.stamp.delete({
      where: { id: parseInt(params.id) },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao deletar selo" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { status, reason } = body;

    const seal = await prisma.stamp.update({
      where: { id: parseInt(params.id) },
      data: { status, reason },
    });

    return NextResponse.json({ seal });
  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao atualizar selo" },
      { status: 500 }
    );
  }
}
