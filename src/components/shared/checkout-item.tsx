import { FC } from "react";
import { cn } from "@/lib/utils";
import * as CheckoutItemDetails from "./cart-item-details";
import { X } from "lucide-react";

interface ICheckoutItem extends CheckoutItemDetails.Props {
    onClickCountButton?: (type: "plus" | "minus") => void;
    onClickRemoveItem?: () => void;
    className?: string;
}

export const CheckoutItem: FC<ICheckoutItem> = ({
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
        <div
            className={cn(
                "flex items-center justify-between",
                {
                    "opacity-50 pointer-events-none": disabled,
                },
                className
            )}
        >
            <div className="flex items-center gap-5 flex-1">
                <CheckoutItemDetails.Image src={imageUrl} />
                <CheckoutItemDetails.Info name={name} details={details} />
            </div>

            <CheckoutItemDetails.Price value={price} />

            <div className="flex items-center gap-5 ml-20">
                <CheckoutItemDetails.CountButton onClick={onClickCountButton} value={quantity} />
                <button type="button" onClick={onClickRemoveItem}>
                    <X size={20} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                </button>
            </div>
        </div>
    );
};
