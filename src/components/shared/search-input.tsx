"use client";

import { useRef, useState, type FC } from "react";
import { useClickAway, useDebounce, useKey } from "react-use";
import { cn } from "@/lib/utils";
import { Api } from "@@/services/api-client";
import Link from "next/link";
import { Search } from "lucide-react";
import { ProductWithRelations } from "@@/@types/prisma";

interface ISearchInput {
    className?: string;
}

export const SearchInput: FC<ISearchInput> = ({ className }) => {
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [focused, setFocused] = useState<boolean>(false);
    const [products, setProducts] = useState<ProductWithRelations[]>([]);
    const ref = useRef<HTMLDivElement>(null);

    useClickAway(ref, () => setFocused(false));
    useKey("Escape", () => setFocused(false));

    useDebounce(
        async () => {
            try {
                const response = await Api.products.search(searchQuery);
                setProducts(response);
            } catch (error) {
                console.log(error);
            }
        },
        200,
        [searchQuery]
    );

    const onClickItem = () => {
        setFocused(false);
        setSearchQuery("");
        setProducts([]);
    };

    return (
        <>
            {focused && <div className="fixed top-0 left-0 bottom-0 right-0 bg-black/50 z-30"></div>}

            <div ref={ref} className={cn("flex rounded-2xl flex-1 justify-between h-11 relative z-30", className)}>
                <Search size={20} className="absolute top-1/2 translate-y-[-50%] left-3 text-gray-400" />
                <input
                    className="rounded-2xl outline-none w-full bg-gray-100 pl-11"
                    type="text"
                    placeholder="Пошук піци..."
                    onFocus={() => setFocused(true)}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />

                {products.length > 0 && (
                    <div
                        className={cn(
                            "absolute w-full bg-white rounded-2xl py-3 top-14 shadow-md transition-all duration-200 invisible opacity-0 z-30",
                            focused && "visible opacity-100 top-12"
                        )}
                    >
                        {products.map((item) => (
                            <Link
                                key={item.id}
                                className="flex items-center gap-3 px-3 py-2 hover:bg-primary/10"
                                href={`/product/${item.id}`}
                                onClick={onClickItem}
                            >
                                <img className="rounded-sm h-8 w-8" src={item.imageUrl} alt={item.name} />
                                <span>{item.name}</span>
                                <span className="text-gray-400">{item.items[0].price}₴</span>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
};
