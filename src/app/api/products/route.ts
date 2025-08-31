import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@@/prisma/prisma-client";

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get('q') ?? undefined

  const res = await prisma.product.findMany({
    where: {
      name: {
        contains: query,
        mode: "insensitive"
      }
    },
    include: {
      items: {
        orderBy: {
          price: "asc"
        }
      }
    },
    take: 5
  })

  return NextResponse.json(res)
}