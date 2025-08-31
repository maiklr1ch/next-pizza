"use client";

import { FC, PropsWithChildren, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "../ui";
import { Title } from "./title";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { CartDrawerItem } from "./cart-drawer-item";
import { cn } from "@/lib/utils";
import { formatPriceValue, getCartItemDetails, getNumberWordVariant } from "@/lib";
import type { PizzaSize, PizzaType } from "@@/constants/pizza";
import { useCart } from "@@/hooks";

interface ICartDrawer {
    className?: string;
}

export const CartDrawer: FC<PropsWithChildren<ICartDrawer>> = ({ children, className }) => {
    const { items, totalAmount, updateItemQuantity, removeCartItem } = useCart();
    const [opened, setOpened] = useState(false);
    const [redirecting, setRedirecting] = useState(false);

    const handleClickCountButton = (id: number, quantity: number, type: "plus" | "minus") => {
        const newQuantity = quantity + (type === "plus" ? 1 : -1);
        updateItemQuantity(id, newQuantity);
    };

    return (
        <Sheet open={opened} onOpenChange={(open) => setOpened(open)}>
            <SheetTrigger asChild>{children}</SheetTrigger>
            <SheetContent
                className={cn(
                    "flex flex-col justify-between pb-0 bg-[#F4F1EE]",
                    !totalAmount && "justify-center",
                    className
                )}
            >
                <VisuallyHidden>
                    <SheetDescription>Список товарів в кошику</SheetDescription>
                </VisuallyHidden>
                {totalAmount > 0 ? (
                    <SheetHeader>
                        <SheetTitle>
                            В кошику <span className="font-bold">{getNumberWordVariant(items.length, "товар")}</span>
                        </SheetTitle>
                    </SheetHeader>
                ) : (
                    <VisuallyHidden>
                        <SheetTitle>В кошику 0 товарів</SheetTitle>
                    </VisuallyHidden>
                )}

                {!totalAmount && (
                    <div className="flex flex-col items-center justify-center w-72 mx-auto">
                        <Image src="/assets/images/empty-box.png" alt="Пустий кошик" width={120} height={120} />
                        <Title size="sm" text="Кошик пустий" className="text-center font-bold my-2" />
                        <p className="text-center text-neutral-500 mb-5">
                            Додайте хоча б одну піцу, щоб зробити замовлення
                        </p>
                        <Button className="w-56 h-12 text-base" onClick={() => setOpened(false)}>
                            <ArrowLeft size={20} className="mr-2" />
                            Повернутись назад
                        </Button>
                    </div>
                )}

                {totalAmount > 0 && (
                    <>
                        <div className="-mx-6 mt-1 overflow-auto scrollbar flex-1">
                            {items.map((item) => (
                                <div className="mb-2" key={item.id}>
                                    <CartDrawerItem
                                        id={item.id}
                                        name={item.name}
                                        imageUrl={item.imageUrl}
                                        quantity={item.quantity}
                                        price={item.price}
                                        details={
                                            item.size && item.pizzaType
                                                ? getCartItemDetails(
                                                      item.pizzaType as PizzaType,
                                                      item.size as PizzaSize,
                                                      item.ingredients
                                                  )
                                                : ""
                                        }
                                        onClickCountButton={(type: "plus" | "minus") =>
                                            handleClickCountButton(item.id, item.quantity, type)
                                        }
                                        onClickRemoveItem={() => removeCartItem(item.id)}
                                        disabled={item.disabled}
                                    />
                                </div>
                            ))}
                        </div>

                        <SheetFooter className="-mx-6 bg-white p-8">
                            <div className="w-full">
                                <div className="flex mb-4">
                                    <span className="flex flex-1 text-base text-neutral-500">
                                        Всього:
                                        <div className="flex-1 border-b border-dotted border-b-neutral-200 relative -top-2 mx-2"></div>
                                    </span>

                                    <span className="font-bold text-lg">{formatPriceValue(totalAmount)} ₴</span>
                                </div>
                                <Link href="/checkout">
                                    <Button
                                        loading={redirecting}
                                        onClick={() => setRedirecting(true)}
                                        type="submit"
                                        className="text-base w-full h-12"
                                    >
                                        Оформити замовлення
                                        <ArrowRight size={20} className="ml-2" />
                                    </Button>
                                </Link>
                            </div>
                        </SheetFooter>
                    </>
                )}
            </SheetContent>
        </Sheet>
    );
};
