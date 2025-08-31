"use client";

import { FC } from "react";
import { useCartStore } from "@@/store";
import { ChoosePizzaForm } from "./choose-pizza-form";
import { ChooseProductForm } from "./choose-product-form";
import type { ProductWithRelations } from "@@/@types/prisma";
import toast from "react-hot-toast";

interface IProductForm {
    product: ProductWithRelations;
    onSubmit?: () => void;
}

export const ProductForm: FC<IProductForm> = ({ product, onSubmit }) => {
    const isPizzaForm = !!product.items[0].pizzaType;
    const { loading, addCartItem } = useCartStore();

    const handleSubmit = async (id?: number, ingredients?: number[]) => {
        try {
            const itemId = id ?? product.items[0].id;
            await addCartItem({
                productItemId: itemId,
                ingredientsIds: ingredients,
            });
            toast.success(product.name + " додано в кошик");
            onSubmit?.();
        } catch (e) {
            console.error(e);
            toast.error("Не вдалось додати товар в кошик");
        }
    };

    if (isPizzaForm)
        return (
            <ChoosePizzaForm
                imageUrl={product.imageUrl}
                name={product.name}
                ingredients={product.ingredients}
                details={product.description ?? ""}
                items={product.items}
                onSubmit={handleSubmit}
                loading={loading}
            />
        );
    else
        return (
            <ChooseProductForm
                name={product.name}
                imageUrl={product.imageUrl}
                price={product.items[0].price}
                details={product.description ?? "Вага: 250 г"}
                onSubmit={handleSubmit}
                loading={loading}
            />
        );
};
