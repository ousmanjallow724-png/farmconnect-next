import { NextResponse } from "next/server";
import { prisma } from "../../src/lib/prisma";

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(orders);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customerName, phone, total, items } = body;

    const newOrder = await prisma.order.create({
      data: {
        customerName: customerName || "Walk-in Buyer",
        phone: phone || "N/A",
        total: Number(total),
        items: typeof items === "string" ? items : JSON.stringify(items),
      },
    });

    return NextResponse.json(newOrder, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to save order" }, { status: 500 });
  }
}