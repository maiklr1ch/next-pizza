import { useEffect, useState } from "react";
import { useSet } from "react-use";
import type { ProductItem } from "@prisma/client";
import type { Variant } from "@/components/shared/group-variants";
import type { PizzaSize, PizzaType } from "@@/constants/pizza";
import { getAvailablePizzaSizes } from "@/lib";

interface ReturnProps {
    size: PizzaSize,
    type: PizzaType,
    activeIngredients: Set<number>,
    availableSizes: Variant[],
    currentItemId?: number,
    setSize: (size: PizzaSize) => void,
    setType: (type: PizzaType) => void,
    addIngredient: (id: number) => void
}

export const usePizzaOptions = (items: ProductItem[]): ReturnProps => {
    const isAvailableTypePizzas = items.some(items => items.pizzaType === 1)
    const initialType: PizzaType = isAvailableTypePizzas ? 1 : 2

    const [size, setSize] = useState<PizzaSize>(30);
    const [type, setType] = useState<PizzaType>(initialType);
    const [activeIngredients, { toggle: addIngredient }] = useSet(new Set<number>());

    const availableSizes = getAvailablePizzaSizes(items, type)

    const currentItemId = items.find(item => item.pizzaType === type && item.size === size)?.id

    useEffect(() => {
        const isAvailableSize = availableSizes.find((item) => +item.value === size && !item.disabled);
        const availableSize = availableSizes.find((item) => !item.disabled);
        if (!isAvailableSize && availableSize) setSize(+availableSize.value as PizzaSize);
    }, [type]);

    return {
        size,
        type,
        activeIngredients,
        availableSizes,
        currentItemId,
        setSize,
        setType,
        addIngredient
    }
}