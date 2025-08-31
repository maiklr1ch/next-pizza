import { cn } from "@/lib/utils";
import { FC } from "react";
import { Title } from "./title";
import { Button } from "../ui";
import { formatPriceValue } from "@/lib";

interface IChooseProductForm {
    name: string;
    imageUrl: string;
    price: number;
    details: string;
    loading?: boolean;
    onSubmit?: () => void;
    className?: string;
}

export const ChooseProductForm: FC<IChooseProductForm> = ({
    name,
    imageUrl,
    price,
    details = "",
    loading,
    onSubmit,
    className,
}) => {
    return (
        <div className={cn("flex flex-1", className)}>
            <div className={cn("flex items-center justify-center flex-1 relative w-full", className)}>
                <img
                    src={imageUrl}
                    alt={name}
                    className={cn("relative left-2 top-2 transition-all z-10 duration-300 w-[350px] h-[350px]")}
                />
            </div>
            <div className="w-[490px] bg-[#f7f6f5] p-7">
                <Title text={name} size="md" className="font-extrabold" />
                <p className="text-gray-400">{details}</p>

                <Button
                    loading={loading}
                    onClick={() => onSubmit?.()}
                    className="h-[50px] px-10 text-base rounded-[18px] w-full mt-8"
                >
                    Додати в кошик за {formatPriceValue(price)}₴
                </Button>
            </div>
        </div>
    );
};
