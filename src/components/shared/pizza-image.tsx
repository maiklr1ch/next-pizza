import { FC } from "react";
import { cn } from "@/lib/utils";

interface IPizzaImage {
    imageUrl: string;
    size: 25 | 30 | 35;
    alt: string;
    className?: string;
}

export const PizzaImage: FC<IPizzaImage> = ({ size, imageUrl, className, alt = "Logo" }) => {
    return (
        <div className={cn("flex items-center justify-center flex-1 relative w-full", className)}>
            <img
                src={imageUrl}
                alt={alt}
                className={cn("relative left-2 top-2 transition-all z-10 duration-300", {
                    "w-[300px] h-[300px]": size === 25,
                    "w-[400px] h-[400px]": size === 30,
                    "w-[490px] h-[490px]": size === 35,
                })}
            />

            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-dashed border-2 rounded-full border-gray-200 w-[450px] h-[450px]"></div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-dotted border-2 rounded-full border-gray-100 w-[370px] h-[370px]"></div>
        </div>
    );
};
