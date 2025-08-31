import { prisma } from "@@/prisma/prisma-client"
import { getUserSession } from "./get-user-session"

export const createOrFindCart = async (token: string) => {
  const user = await getUserSession()

  let userCart = await prisma.cart.findFirst({
    where: { token }
  })

  if (!userCart)
    userCart = await prisma.cart.create({
      data: {
        token
      }
    })

  if (user?.id) {
    await prisma.cart.update({
      where: { id: userCart.id },
      data: {
        user: { connect: { id: +user.id } }
      }
    })
  }

  return userCart
}