import { FC, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ICheckoutItemDetails {
    title?: ReactNode
    value?: ReactNode
    className?: string;
}

export const CheckoutItemDetails: FC<ICheckoutItemDetails> = ({ title, value, className }) => {
    return (
        <div className={cn("flex my-4", className)}>
            <span className="flex flex-1 text-lg text-neutral-500">
                {title}
                <div className="flex-1 border-b border-dashed border-b-neutral-200 relative -top-2 mx-2" />
            </span>
            <span className="font-bold text-lg">{value}</span>
        </div>
    );
};
