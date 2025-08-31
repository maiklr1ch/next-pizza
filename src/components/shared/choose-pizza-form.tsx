"use client";

import { cn } from "@/lib/utils";
import { FC } from "react";
import { usePizzaOptions } from "@@/hooks";
import { getPizzaDetails } from "@/lib";
import { Title } from "./title";
import { PizzaImage } from "./pizza-image";
import { Button } from "../ui";
import { GroupVariants } from "./group-variants";
import { type PizzaSize, type PizzaType, pizzaTypes } from "@@/constants/pizza";
import type { Ingredient, ProductItem } from "@prisma/client";
import { IngredientItem } from "./indgredient-item";

interface IChoosePizzaForm {
    name: string;
    imageUrl: string;
    ingredients: Ingredient[];
    items: ProductItem[];
    loading?: boolean;
    details: string
    onSubmit?: (id: number, indgredients: number[]) => void;
    className?: string;
}

export const ChoosePizzaForm: FC<IChoosePizzaForm> = ({
    name,
    imageUrl,
    ingredients,
    items,
    loading,
    details,
    onSubmit,
    className,
}) => {
    const {
        type,
        setType,
        size,
        setSize,
        activeIngredients,
        addIngredient,
        availableSizes: availablePizzaSizes,
        currentItemId,
    } = usePizzaOptions(items);

    const { totalPrice, textDetails } = getPizzaDetails(type, size, items, ingredients, activeIngredients);

    const handleClickAdd = () => {
        if (!currentItemId) return;
        onSubmit?.(currentItemId, Array.from(activeIngredients));
    };

    return (
        <div className={cn("flex flex-1", className)}>
            <PizzaImage imageUrl={imageUrl} alt={name} size={size} />
            <div className="w-[490px] bg-[#f7f6f5] p-7">
                <Title text={name} size="md" className="font-extrabold" />
                <p className="text-sm">{textDetails}</p>
                <p className="text-gray-400">{details}</p>
                <div className="flex flex-col gap-3 my-5">
                    <GroupVariants
                        items={availablePizzaSizes}
                        selectedValue={String(size)}
                        onClick={(value) => setSize(+value as PizzaSize)}
                    />
                    <GroupVariants
                        items={pizzaTypes}
                        selectedValue={String(type)}
                        onClick={(value) => setType(+value as PizzaType)}
                    />
                </div>
                <Title text="Додати за смаком" size="sm" className="font-semibold mb-1" />
                <div className="py-4 h-[240px] overflow-auto scrollbar">
                    <div className="grid grid-cols-3 gap-4">
                        {ingredients.map((ingredient) => (
                            <IngredientItem
                                key={ingredient.id}
                                imageUrl={ingredient.imageUrl}
                                name={ingredient.name}
                                price={ingredient.price}
                                onClick={() => addIngredient(ingredient.id)}
                                active={activeIngredients.has(ingredient.id)}
                            />
                        ))}
                    </div>
                </div>
                <Button
                    loading={loading}
                    className="h-[50px] px-10 text-base rounded-[18px] w-full mt-8"
                    onClick={handleClickAdd}
                >
                    Додати в кошик за {totalPrice}₴
                </Button>
            </div>
        </div>
    );
};
