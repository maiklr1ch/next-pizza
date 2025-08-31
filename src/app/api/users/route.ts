import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@@/prisma/prisma-client";

export async function GET() {
  const users = await prisma.user.findMany()

  return NextResponse.json(users)
}

export async function POST(req: NextRequest) {
  const data = await req.json()

  if (!data.fullName || !data.password || !data.email)
    return NextResponse.json(null, { status: 400 })

  const res = await prisma.user.create({
    data: {
      fullName: data.fullName,
      email: data.email,
      password: data.password
    }
  })

  return NextResponse.json(res)
}