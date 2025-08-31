import { prisma } from "@@/prisma/prisma-client";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const code = req.nextUrl.searchParams.get('code')

    if(!code)
      return NextResponse.json({ "message": "Код верификації не знайдено" }, { status: 400 })

    const verification = await prisma.verificationCode.findFirst({
      where: { code }
    })

    if (!verification)
      return NextResponse.json({ "message": "Код верификації не знайдено" }, { status: 400 })

    await prisma.user.update({
      data: { verified: true },
      where: { id: verification.userId }
    })

    await prisma.verificationCode.delete({
      where: { id: verification.id }
    })

    return NextResponse.redirect(new URL("/?verified", req.url))
  } catch (error) {
    console.log("[VERIFY_EMAIL] Server error", error)
    return NextResponse.json({ "message": "Не вдалось підтвердити акаунт" }, { status: 500 });
  }
}