"use server"

import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { prisma } from "@@/prisma/prisma-client";
import { OrderStatus, Prisma } from "@prisma/client";
import { PayOrderTemplate, VerifyEmailTemplate, type CheckoutFormValues } from "@/components";
import { calcTotalCartPrice, createPayment, getUserSession, sendEmail } from "@/lib";
import { hashSync } from "bcryptjs";

export async function createOrder(data: CheckoutFormValues) {
  try {
    const cookieStore = await cookies()

    const token = cookieStore.get("cartToken")?.value
    if (!token)
      throw new Error("Cart token not found")

    // Поиск корзины по токену
    const userCart = await prisma.cart.findFirst({
      where: { token },
      include: {
        user: true,
        items: {
          include: {
            ingredients: true,
            productItem: {
              include: {
                product: true
              }
            }
          }
        }
      }
    })

    // Если корзина не найдена возвращем ошибку
    if (!userCart)
      throw new Error("Cart not found")

    // Если корзина пустая возвращаем ошибку
    if (!userCart.totalAmount)
      throw new Error("Cart is empty")

    // Создание заказа
    const { totalPrice } = calcTotalCartPrice(userCart.totalAmount)

    const order = await prisma.order.create({
      data: {
        token,
        fullName: data.firstName + " " + data.lastName,
        email: data.email,
        phone: data.phone,
        address: data.address,
        comment: data.comment,
        totalAmount: totalPrice,
        status: OrderStatus.PENDING,
        items: userCart.items,
        userId: userCart.userId
      }
    })

    // Очистка корзины
    await prisma.cart.update({
      where: { id: userCart.id },
      data: {
        totalAmount: 0
      }
    })

    await prisma.cartItem.deleteMany({
      where: {
        cartId: userCart.id
      }
    })

    // Создание ссылки на оплату
    const payment = await createPayment({
      name: "Next Pizza — Сплатити замовлення №" + order.id,
      amount: order.totalAmount,
      orderId: order.id,
      email: order.email
    })

    const paymentUrl = payment.url ?? ""

    await prisma.order.update({
      where: { id: order.id },
      data: {
        paymentId: payment.id
      }
    })

    // Отправка письма на почту
    await sendEmail(
      data.email,
      "Next Pizza — Сплатіть замовлення №" + order.id,
      PayOrderTemplate({
        orderId: order.id,
        totalAmount: order.totalAmount,
        paymentUrl
      }) as ReactNode
    )

    return paymentUrl
  } catch (err) {
    console.log("[CreateOrder] Server error", err)
  }
}

export async function updateUserInfo(body: Prisma.UserUpdateInput) {
  try {
    const currentUser = await getUserSession();

    if (!currentUser)
      throw new Error("Unauthorized")

    const findUser = await prisma.user.findFirst({
      where: { id: +currentUser.id }
    })

    await prisma.user.update({
      where: { id: +currentUser.id },
      data: {
        fullName: body.fullName ?? findUser?.fullName,
        email: body.email ?? findUser?.email,
        password: body.password ? hashSync(body.password as string, 10) : findUser?.password
      }
    })
  } catch (err) {
    console.log("[UpdateUserInfo] Server error", err)
  }
}

export async function registerUser(body: Prisma.UserCreateInput) {
  try {
    // Поиск пользователя по почте
    const findUser = await prisma.user.findFirst({
      where: { email: body.email }
    })

    // Если уже существует или не активирован выдаем ошибку
    if (findUser) {
      if (!findUser.verified)
        throw new Error("Email is not verified")

      throw new Error("User is already exists")
    }

    // Создаем пользователя
    const createdUser = await prisma.user.create({
      data: {
        fullName: body.fullName,
        email: body.email,
        password: hashSync(body.password, 10)
      }
    })

    // Создаем код верификации
    const code = Math.floor(100000 + Math.random() * 900000).toString()

    await prisma.verificationCode.create({
      data: {
        code,
        userId: createdUser.id
      }
    })

    await sendEmail(
      createdUser.email,
      "Next Pizza — Підтвердження реєстрації",
      VerifyEmailTemplate({ code }) as ReactNode
    )
    
    return true
  } catch (err) {
    console.log("[RegisterUser] Server error", err)
    return false
  }
}