import { FC } from "react";
import type { ICountButton } from "./count-button";
import { Button } from "../ui";
import { cn } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";

interface ICountIconButton {
    type?: "plus" | "minus";
    size?: ICountButton["size"];
    disabled?: boolean;
    onClick?: () => void;
}

export const CountIconButton: FC<ICountIconButton> = ({ type, disabled, onClick, size }) => {
    return (
        <Button
            variant={"outline"}
            type="button"
            disabled={disabled}
            onClick={onClick}
            className={cn(
                "p-0 hover:bg-primary hover:text-white disabled:bg-white disabled:border-gray-400 disabled:text-gray-400",
                size === "sm" ? "w-[30px] h-[30px] rounded-[10px]" : "w-[38px] h-[38px] rounded-md"
            )}
        >
            {type === "plus" ? <Plus size={size === "sm" ? 16 : 20} /> : <Minus size={size === "sm" ? 16 : 20} />}
        </Button>
    );
};
