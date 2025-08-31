import { getUserSession } from "@/lib";
import { prisma } from "@@/prisma/prisma-client";
import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const user = await getUserSession()

    if (!user)
      return NextResponse.json({ message: "Ви не авторизовані" }, { status: 401 })

    const data = await prisma.user.findUnique({
      where: { id: +user.id },
      select: {
        fullName: true,
        email: true
      }
    })

    return NextResponse.json(data)
  } catch (err) {
    console.log("[USER_GET] Server error", err)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}