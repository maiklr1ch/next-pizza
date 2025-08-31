import { FC } from "react";
import { cn } from "@/lib/utils";
import { CircleCheck } from "lucide-react";

interface IIngredientItem {
    imageUrl: string;
    name: string;
    price: number;
    active?: boolean;
    onClick?: () => void;
    className?: string;
}

export const IngredientItem: FC<IIngredientItem> = ({ name, imageUrl, price, active, onClick, className }) => {
    return (
        <div
            className={cn(
                "flex flex-col p-2 rounded-md bg-white w-32 text-center relative cursor-pointer shadow-md",
                {"border-primary border-[2px] p-1.5": active},
                className
            )}
            onClick={onClick}
        >
            <img src={imageUrl} alt={name} width={110} height={110} />
            <span className="text-xs mb-1">{name}</span>
            <span className="font-bold">{price} ₴</span>
            {active && <CircleCheck className="absolute top-2 right-2 text-primary" />}
        </div>
    );
};
