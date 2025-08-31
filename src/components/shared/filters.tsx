"use client";

import { useEffect, type FC } from "react";
import { cn } from "@/lib/utils";
import { Input } from "../ui";
import { Title } from "./title";
import { RangeSlider } from "./range-slider";
import { CheckboxFiltersGroup } from "./checkbox-filters-group";
import { useFilters, useIngredients, useQueryFilters } from "@@/hooks";
import { DEFAULT_MAX_PRICE, DEFAULT_MIN_PRICE } from "@@/constants/pizza";
import toast from "react-hot-toast";
import { useRouter, useSearchParams } from "next/navigation";

interface IFilters {
    className?: string;
}

const [minPrice, maxPrice] = [DEFAULT_MIN_PRICE, DEFAULT_MAX_PRICE];

export const Filters: FC<IFilters> = ({ className }) => {
    const { ingredients, loading } = useIngredients();
    const filters = useFilters(minPrice, maxPrice);
    const searchParams = useSearchParams()
    const  router = useRouter()

    useQueryFilters(filters)

    const items = ingredients.map((item) => ({
        text: item.name,
        value: String(item.id),
    }));

    const updatePrices = (prices: number[]) => {
        filters.setPrices("priceFrom", prices[0])
        filters.setPrices("priceTo", prices[1])
    }

    useEffect(() => {
        let message = "";

        if (searchParams.has('paid')) 
            message = "Дякуємо за покупку!\nЗамовлення успішно оформлене❤️‍🔥";

        if(searchParams.has("verified"))
            message = "Акаунт підтверджено";

        if(message) {
            toast.success(message, {
                duration: 3000
            })
            router.replace('/')
        }
    }, []);

    return (
        <div className={cn("", className)}>
            <Title text="Фільтрація" size="sm" className="mb-5 font-bold" />
            {/* Верхние чекбоксы */}
            <CheckboxFiltersGroup
                name="types"
                title="Тип тіста:"
                className="mb-5"
                onClickCheckbox={filters.setPizzaTypes}
                selected={filters.pizzaTypes}
                items={[
                    { text: "Традиційне", value: "1" },
                    { text: "Тонке", value: "2" },
                ]}
            />

            <CheckboxFiltersGroup
                name="sizes"
                title="Розміри:"
                className="mb-5"
                onClickCheckbox={filters.setPizzaSizes}
                selected={filters.pizzaSizes}
                items={[
                    { text: "25 см", value: "25" },
                    { text: "30 см", value: "30" },
                    { text: "35 см", value: "35" },
                ]}
            />

            {/* Фильтр цен */}
            <div className="mt-5 border-y border-y-neutral-100 py-6 pb-7">
                <Title text="Ціна від та до:" size="xs" className="font-bold mb-3" />
                <div className="flex gap-3 mb-5">
                    <Input
                        type="number"
                        placeholder={String(minPrice)}
                        min={minPrice}
                        max={maxPrice - 1}
                        value={String(filters.priceFrom) ?? minPrice}
                        onChange={(e) => filters.setPrices("priceFrom", +e.target.value)}
                    />
                    <Input
                        type="number"
                        placeholder={String(maxPrice)}
                        min={minPrice + 1}
                        max={maxPrice}
                        value={String(filters.priceTo) ?? maxPrice}
                        onChange={(e) => filters.setPrices("priceTo", +e.target.value)}
                    />
                </div>
                <RangeSlider
                    min={minPrice}
                    max={maxPrice}
                    step={maxPrice - minPrice > 500 ? 10 : 1}
                    value={[filters.priceFrom ?? minPrice, filters.priceTo ?? maxPrice]}
                    onValueChange={updatePrices}
                />
            </div>

            {/* Фильтр ингридиентов */}
            <CheckboxFiltersGroup
                name="ingredients"
                title="Інгредієнти:"
                className="mt-5"
                limit={6}
                defaultItems={items.slice(0, 6)}
                items={items}
                loading={loading}
                onClickCheckbox={filters.setIngredients}
                selected={filters.selectedIngredients}
            />
        </div>
    );
};
