"use client";

import { FC } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { type ProductWithRelations } from "@@/@types/prisma";
import { ProductForm } from "../product-form";

interface IChooseProductModal {
    product: ProductWithRelations;
    className?: string;
}

export const ChooseProductModal: FC<IChooseProductModal> = ({ product, className }) => {
    const router = useRouter();

    return (
        <Dialog open={!!product} onOpenChange={() => router.back()}>
            <DialogContent
                className={cn(className, "p-0 w-[1060px] max-w-[1060px] min-h-[550px] bg-white overflow-hidden")}
            >
                <VisuallyHidden>
                    <DialogTitle>{product.name}</DialogTitle>
                    <DialogDescription>Виберіть продукт всередині цього вікна</DialogDescription>
                </VisuallyHidden>
                <ProductForm product={product} onSubmit={() => router.back()} />
            </DialogContent>
        </Dialog>
    );
};
