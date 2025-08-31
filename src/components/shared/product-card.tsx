import Link from "next/link";
import { FC } from "react";
import { Title } from "./title";
import { Button } from "../ui";
import { Plus } from "lucide-react";
import { Ingredient } from "@prisma/client";

interface IProductCard {
    id: number;
    name: string;
    price: number;
    imageUrl?: string;
    description?: string | null
    ingredients: Ingredient[]
    className?: string;
}

export const ProductCard: FC<IProductCard> = ({
    id,
    name,
    price,
    imageUrl,
    ingredients,
    description,
    className,
}) => {
    const details = description || 'Вага: 250 г'

    return (
        <div className={className}>
            <Link href={`/product/${id}`}>
                <div className="flex justify-center h-[260px] p-6 bg-secondary rounded-lg">
                    <img
                        src={imageUrl}
                        className="h-[212px] w-[212px]"
                        alt="Product"
                    />
                </div>
                <Title size="sm" text={name} className="font-bold mt-3 mb-1" />
                <p className="text-gray-400 text-sm">
                    {details}
                </p>
                <div className="flex items-center justify-between mt-4">
                    <span className="text-[20px] leading-7">від <b>{price} ₴</b></span>
                    <Button variant="secondary" className="text-base font-bold">
                        <Plus size={20} className="mr-1" />
                        Додати
                    </Button>
                </div>
            </Link>
        </div>
    );
};
