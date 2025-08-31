"use client";

import { ChangeEvent, FC, useState } from "react";
import { FilterCheckbox, type IFilterCheckbox } from "./filter-checkbox";
import { Title } from "./title";
import { Input, Skeleton } from "../ui";

type Item = IFilterCheckbox;

interface ICheckboxFiltersGroup {
    title: string;
    items: Item[];
    defaultItems?: Item[];
    limit?: number;
    loading?: boolean;
    searchInputPlaceholder?: string;
    onClickCheckbox?: (id: string) => void;
    defaultValue?: string[] | readonly string[];
    selected?: Set<string>;
    className?: string;
    name?: string;
}

export const CheckboxFiltersGroup: FC<ICheckboxFiltersGroup> = ({
    name,
    title,
    items,
    defaultItems = items,
    searchInputPlaceholder = "Пошук...",
    limit = 6,
    loading,
    defaultValue,
    onClickCheckbox,
    selected,
    className,
}) => {
    const [showAll, setShowAll] = useState(false);
    const [searchValue, setSearchValue] = useState("");

    const onChangeSearchInput = (e: ChangeEvent<HTMLInputElement>) =>
        setSearchValue(e.target.value);

    if (loading)
        return (
            <div className={className}>
                <Title text={title} size="xs" className="font-bold mb-3" />
                {Array(limit)
                    .fill(0)
                    .map((_, idx) => (
                        <Skeleton
                            key={idx}
                            className="h-6 mb-4 rounded-[8px]"
                        />
                    ))}
                <Skeleton className="w-28 h-6 mb-4 rounded-[8px]" />
            </div>
        );

    const list = showAll
        ? items.filter((item) =>
              item.text.toLowerCase().includes(searchValue.toLowerCase())
          )
        : defaultItems?.slice(0, limit);

    return (
        <div className={className}>
            <Title text={title} size="xs" className="font-bold mb-3" />

            {showAll && (
                <div className="mb-5">
                    <Input
                        placeholder={searchInputPlaceholder}
                        className="bg-gray-50 border-none"
                        onChange={onChangeSearchInput}
                    />
                </div>
            )}

            <div className="flex flex-col gap-4 max-h-96 pr-2 overflow-auto scrollbar">
                {list.map((item) => (
                    <FilterCheckbox
                        key={String(item.value)}
                        text={item.text}
                        value={item.value}
                        endAdornment={item.endAdornment}
                        checked={selected?.has(item.value)}
                        onCheckedChange={() => onClickCheckbox?.(item.value)}
                        name={name}
                    />
                ))}
            </div>
            {items.length > limit && (
                <div
                    className={
                        showAll ? "border-t border-t-neutral-100 mt-4" : ""
                    }
                >
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="text-primary mt-3"
                    >
                        {showAll ? "Сховати" : "+ Показати всі"}
                    </button>
                </div>
            )}
        </div>
    );
};
