"use client";

import { cn } from "@/lib/utils";
import { FC } from "react";

export type Variant = {
    name: string;
    value: string;
    disabled?: boolean;
};

interface IGroupVariants {
    items: readonly Variant[];
    defaultValue?: string;
    onClick?: (value: Variant["value"]) => void;
    className?: string;
    selectedValue?: Variant["value"];
}

export const GroupVariants: FC<IGroupVariants> = ({ items, onClick, defaultValue, selectedValue, className }) => {
    return (
        <div className={cn("flex justify-between bg-[#ECECEC] rounded-3xl p-1 select-none", className)}>
            {items.map((item) => (
                <div
                    key={item.name}
                    onClick={() => !item.disabled && onClick?.(item.value)}
                    className={cn(
                        "flex items-center justify-center cursor-pointer h-[30px] px-5 flex-1 rounded-3xl transition-all duration-500 text-sm",
                        {
                            "bg-white shadow": item.value === selectedValue,
                            "text-gray-500 opacity-50 cursor-not-allowed": item.disabled,
                        }
                    )}
                >
                    {item.name}
                </div>
            ))}
        </div>
    );
};
