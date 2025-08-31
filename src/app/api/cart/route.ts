import crypto from 'crypto'
import { prisma } from "@@/prisma/prisma-client";
import { NextRequest, NextResponse } from "next/server";
import { createOrFindCart, updateCartTotalAmount } from '@/lib';
import type { CreateCartItemValues } from '@@/services/dto/cart.dto';

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('cartToken')?.value
    if (!token)
      return NextResponse.json({ totalAmount: 0, items: [] });

    const userCart = await prisma.cart.findFirst({
      where: { token },
      include: {
        items: {
          orderBy: {
            createdAt: 'desc',
          },
          include: {
            productItem: {
              include: {
                product: true
              }
            },
            ingredients: true
          }

        },
      }
    })

    return NextResponse.json(userCart);
  } catch (error) {
    console.log("[CART_GET] Server error", error)
    return NextResponse.json({ "message": "Не вдалось отримати кошик" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    let token = req.cookies.get('cartToken')?.value
    if (!token)
      token = crypto.randomUUID()
    const body = (await req.json()) as CreateCartItemValues;

    const userCart = await createOrFindCart(token)

    const findCartItem = await prisma.cartItem.findFirst({
      where: {
        cartId: userCart.id,
        productItemId: body.productItemId,
        ingredients: {
          every: {
            id: { in: body.ingredientsIds },
          }
        }
      },
      include: {
        ingredients: true
      }
    })

    if (findCartItem && findCartItem.ingredients.length === (body.ingredientsIds?.length ?? 0)) {
      await prisma.cartItem.update({
        where: { id: findCartItem.id },
        data: {
          quantity: {
            increment: 1
          }
        }
      })
    } else {
      await prisma.cartItem.create({
        data: {
          cart: {
            connect: { id: userCart.id }
          },
          productItem: {
            connect: { id: body.productItemId }
          },
          quantity: 1,
          ingredients: {
            connect: body.ingredientsIds?.map(id => ({ id }))
          }
        }
      })
    }

    const updatedUserCart = await updateCartTotalAmount(token);

    const response = NextResponse.json(updatedUserCart)
    response.cookies.set('cartToken', token, { maxAge: 60 * 60 * 24 * 14 })
    return response
  } catch (error) {
    console.log("[CART_POST] Server error", error)
    return NextResponse.json({ "message": "Не вдалось створити кошик" }, { status: 500 });
  }
}