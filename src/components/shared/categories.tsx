"use client";

import Link from "next/link";
import { FC } from "react";
import { useCategoryStore } from "@@/store"
import { Category } from "@prisma/client";
import { cn } from "@/lib/utils";

interface ICategories {
    items: Category[];
    className?: string;
}

export const Categories: FC<ICategories> = ({ items, className }) => {
    const categoryActiveId = useCategoryStore((state) => state.activeId);

    return (
        <div className={cn("inline-flex gap-1 items-center bg-gray-50 p-1 rounded-2xl", className)}>
            {items.map(({ id, name }) => (
                <Link
                    key={id}
                    className={cn(
                        "flex items-center h-11 rounded-2xl font-bold px-5",
                        id === categoryActiveId && "text-primary bg-white shadow-md shadow-gray-200"
                    )}
                    href={`#${name}`}
                >
                    <button>{name}</button>
                </Link>
            ))}
        </div>
    );
};
