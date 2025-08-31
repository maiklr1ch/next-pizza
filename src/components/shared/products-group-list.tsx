"use client"

import { FC, RefObject, useEffect, useRef } from "react";
import { useIntersection } from "react-use"
import { Title } from "./title";
import { ProductCard } from "./product-card";
import { cn } from "@/lib/utils";
import { useCategoryStore } from "@@/store";
import { ProductWithRelations } from "@@/@types/prisma";

interface IProductsGroupList {
    title: string;
    items: ProductWithRelations[];
    listClassName?: string;
    className?: string;
    categoryId: number;
}

export const ProductsGroupList: FC<IProductsGroupList> = ({
    title,
    items,
    categoryId,
    listClassName,
    className,
}) => {
    const setActiveCategoryId = useCategoryStore(state => state.setActiveId)
    const intersectionRef = useRef<HTMLDivElement>(null);
    const intersection = useIntersection(intersectionRef as RefObject<HTMLDivElement>, {
        threshold: 0.3
    })

    useEffect(() => {
        if(intersection?.isIntersecting) {
            setActiveCategoryId(categoryId)
        }
    }, [intersection?.isIntersecting])

    return (
        <div className={className} id={title} ref={intersectionRef}>
            <Title size="lg" text={title} className="font-extrabold mb-5" />

            <div className={cn("grid grid-cols-3 gap-[50px]", listClassName)}>
                {items.map((product, i) => (
                    <ProductCard
                        id={product.id}
                        key={product.id}
                        name={product.name}
                        imageUrl={product.imageUrl}
                        price={product.items[0].price}
                        ingredients={product.ingredients}
                        description={product.description}
                    />
                ))}
            </div>
        </div>
    );
};
