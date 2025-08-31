import { FC } from "react";
import { Trash2Icon } from "lucide-react";
import { cn } from "@/lib/utils";

import * as CartItem from "./cart-item-details";

interface ICartDrawerItem extends CartItem.Props {
    onClickCountButton?: (type: "plus" | "minus") => void;
    onClickRemoveItem: () => void;
    className?: string;
}

export const CartDrawerItem: FC<ICartDrawerItem> = ({
    onClickCountButton,
    onClickRemoveItem,
    details,
    imageUrl,
    name,
    price,
    quantity,
    disabled,
    className,
}) => {
    return (
        <div className={cn("flex bg-white gap-6 p-5", {
            "opacity-50 pointer-events-none": disabled
        }, className)}>
            <CartItem.Image src={imageUrl} />
            <div className="flex-1">
                <CartItem.Info name={name} details={details} />
                <hr className="my-3" />
                <div className="flex items-center justify-between">
                    <CartItem.CountButton onClick={onClickCountButton} value={quantity} />
                    <div className="flex items-center gap-3">
                        <CartItem.Price value={price} />
                        <Trash2Icon
                            className="text-gray-400 cursor-pointer hover:text-gray-600"
                            size={16}
                            onClick={onClickRemoveItem}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
