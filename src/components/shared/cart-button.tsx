"use client";

import { FC } from "react";
import { Button } from "../ui";
import { ArrowRight, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";
import { CartDrawer } from "./cart-drawer";
import { useCartStore } from "@@/store";
import { formatPriceValue } from "@/lib";

interface ICartButton {
    className?: string;
}

export const CartButton: FC<ICartButton> = ({ className }) => {
    const { totalAmount, items, loading } = useCartStore();

    return (
        <CartDrawer>
            <Button loading={loading} className={cn("relative group", { "w-[110px]": loading }, className)}>
                <b>{formatPriceValue(totalAmount)} ₴</b>
                <span className="h-full w-[1px] bg-white/30 mx-3"></span>
                <div className="flex items-center gap-1 transition duration-300 group-hover:opacity-0">
                    <ShoppingCart size={16} strokeWidth={2} />
                    <b>{items.length}</b>
                </div>
                <ArrowRight
                    size={20}
                    className="absolute right-5 transition duration-300 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
                />
            </Button>
        </CartDrawer>
    );
};
