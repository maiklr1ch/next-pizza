import { notFound } from "next/navigation";
import { prisma } from "@@/prisma/prisma-client";
import { Container, ProductForm } from "@/components/shared";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = await prisma.product.findFirst({
        where: { id: +id },
        include: {
            items: true,
            ingredients: true,
            category: {
                include: {
                    products: {
                        include: {
                            items: true,
                        },
                    },
                },
            },
        },
    });

    if (!product) return notFound();

    const categoryName = product.category.name;

    return (
        <Container className="flex flex-col my-10">
            {/* Ссылки для перехода на главную / категорию / текущий продукт */}
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/">Головна</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator className="text-gray-400">/</BreadcrumbSeparator>
                    <BreadcrumbItem>
                        <BreadcrumbLink href={`/#${categoryName}`}>{categoryName}</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator className="text-gray-400">/</BreadcrumbSeparator>
                    <BreadcrumbItem>
                        <BreadcrumbPage>{product.name}</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>

            {/* Форма продукта */}
            <ProductForm product={product} />
        </Container>
    );
}
