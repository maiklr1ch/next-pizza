import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@@/prisma/prisma-client"

interface IParams {
  params: Promise<{
    id: string
  }>
}

export async function GET(_req: NextRequest, { params }: IParams) {
  const id = (await params).id
  if (isNaN(+id))
    return NextResponse.json(null, { status: 400 })

  const res = await prisma.user.findFirst({
    where: {
      id: +id
    }
  })

  if (!res)
    return NextResponse.json(null, { status: 404 })

  return NextResponse.json(res)
}