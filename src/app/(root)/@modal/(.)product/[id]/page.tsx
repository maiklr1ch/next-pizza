import { notFound } from "next/navigation";
import { prisma } from "@@/prisma/prisma-client";
import { ChooseProductModal } from "@/components/shared";

export default async function ProductModalPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const product = await prisma.product.findFirst({
        where: {
            id: +id,
        },
        include: {
            items: true,
            ingredients: true,
        },
    });

    if(!product) return notFound()

    return (
        <ChooseProductModal product={product}/>
    );
}
