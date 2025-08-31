import { ReactNode } from "react";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@@/prisma/prisma-client";
import { OrderStatus } from "@prisma/client";
import type { CartItemDTO } from "@@/services/dto/cart.dto";
import { sendEmail } from "@/lib";
import { SuccessOrderTemplate } from "@/components";

export async function GET(req: NextRequest) {
  try {
    const paymentId = req.nextUrl.searchParams.get("session_id")

    const order = await prisma.order.findFirst({
      where: {
        paymentId
      }
    })

    if (!order)
      return NextResponse.json({ error: "Order not found" })

    await prisma.order.update({
      where: {
        id: order.id
      },
      data: {
        status: OrderStatus.SUCCEEDED
      }
    })

    const items = order.items as unknown as CartItemDTO[]

    await sendEmail(
      order.email,
      "Next Pizza — Замовлення успішно оформлене❤️‍🔥",
      SuccessOrderTemplate({
        items,
        orderId: order.id,
        totalAmount: order.totalAmount
      }) as ReactNode
    )
    return NextResponse.redirect(new URL('/?paid', req.url))
  } catch (error) {
    console.log("[Checkout callback] Server error", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}