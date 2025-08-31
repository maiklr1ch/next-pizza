import { NextResponse } from "next/server";
import { prisma } from "@@/prisma/prisma-client";

export async function GET() {
  const res = await prisma.story.findMany({
    include: {
      items: true
    }
  })

  return NextResponse.json(res)
}