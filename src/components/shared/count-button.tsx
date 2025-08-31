import { cn } from "@/lib/utils";
import { FC } from "react";
import { CountIconButton } from "./count-icon-button";

export interface ICountButton {
    value?: number;
    size?: "sm" | "lg";
    className?: string;
    onClick?: (type: "plus" | "minus") => void;
}

export const CountButton: FC<ICountButton> = ({ value = 1, size = "sm", onClick, className }) => {
    return (
        <div className={cn("inline-flex items-center justify-between gap-3", className)}>
            <CountIconButton onClick={() => onClick?.("minus")} disabled={value <= 1} size={size} type="minus" />

            <b className={size === "sm" ? "text-sm" : "text-md"}>{value}</b>

            <CountIconButton onClick={() => onClick?.("plus")} size={size} type="plus" />
        </div>
    );
};
