import { cn } from "@/lib/utils";
import { FC, PropsWithChildren, ReactNode } from "react";
import { Title } from "./title";

interface IWhiteBlock {
    className?: string;
    contentClassName?: string;
    title?: string;
    endAdornment?: ReactNode;
}

export const WhiteBlock: FC<PropsWithChildren<IWhiteBlock>> = ({
    title,
    endAdornment,
    className,
    contentClassName,
    children,
}) => {
    return (
        <div className={cn("bg-white rounded-3xl", className)}>
            {title && (
                <div className="flex items-center justify-between px-7 py-5 border-b border-gray-100">
                    <Title text={title} size="sm" className="font-bold" />
                    {endAdornment}
                </div>
            )}

            <div className={cn("px-5 py-4", contentClassName)}>{children}</div>
        </div>
    );
};
