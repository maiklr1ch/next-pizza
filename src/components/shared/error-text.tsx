import { FC } from "react";
import { cn } from "@/lib/utils";

interface IErrorText {
    text: string;
    className?: string;
}

export const ErrorText: FC<IErrorText> = ({ text, className }) => {
    return <p className={cn("text-red-500 text-sm", className)}>{text}</p>;
};
