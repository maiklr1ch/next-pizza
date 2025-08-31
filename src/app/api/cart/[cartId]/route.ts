import { updateCartTotalAmount } from "@/lib";
import { prisma } from "@@/prisma/prisma-client";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ cartId: string }> }) {
  try {
    const { cartId } = await params;
    const body = (await req.json()) as { quantity: number };
    const token = req.cookies.get('cartToken')?.value

    if (!token)
      return NextResponse.json({ "message": "Кошик не знайдено" }, { status: 404 });

    const cartItem = prisma.cartItem.findFirst({
      where: {
        id: +cartId,
        cart: {
          token
        }
      }
    })

    if (!cartItem)
      return NextResponse.json({ "message": "Товар не знайдено" }, { status: 404 });

    await prisma.cartItem.update({
      where: {
        id: +cartId,
        cart: {
          token
        }
      },
      data: {
        quantity: body.quantity,
      }
    })

    const updatedUserCart = await updateCartTotalAmount(token);
    return NextResponse.json(updatedUserCart);
  } catch (error) {
    console.log("[CART_PATCH] Server error", error)
    return NextResponse.json({ "message": "Не вдалось оновити товар в кошику" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ cartId: string }> }) {
  try {
    const { cartId } = await params;
    const token = req.cookies.get('cartToken')?.value

    if (!token)
      return NextResponse.json({ "message": "Кошик не знайдено" }, { status: 404 });

    const cartItem = prisma.cartItem.findFirst({
      where: {
        id: +cartId,
        cart: {
          token
        }
      }
    })

    if (!cartItem)
      return NextResponse.json({ "message": "Товар не знайдено" }, { status: 404 });

    await prisma.cartItem.delete({
      where: {
        id: +cartId,
        cart: {
          token
        }
      }
    })

    const updatedUserCart = await updateCartTotalAmount(token);
    return NextResponse.json(updatedUserCart);
  } catch (error) {
    console.log("[CART_DELETE] Server error", error)
    return NextResponse.json({ "message": "Не вдалось видалити товар з кошику" }, { status: 500 });
  }
}