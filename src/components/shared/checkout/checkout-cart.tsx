import { FC } from "react";
import { WhiteBlock } from "../white-block";
import { CheckoutItem } from "../checkout-item";
import { getCartItemDetails } from "@/lib";
import type { PizzaSize, PizzaType } from "@@/constants/pizza";
import type { CartStateItem } from "@/lib/get-cart-details";
import { CheckoutItemSkeleton } from "../checkout-item-skeleton";

interface ICheckoutCart {
    items: CartStateItem[];
    onClickCountButton: (id: number, quantity: number, type: "plus" | "minus") => void;
    removeCartItem: (id: number) => void;
    className?: string;
    loading?: boolean;
}

export const CheckoutCart: FC<ICheckoutCart> = ({ items, onClickCountButton, removeCartItem, className, loading }) => {
    return (
        <WhiteBlock title="1. Кошик" className={className}>
            <div className="flex flex-col gap-5">
                {loading && !items.length
                    ? [...Array(3)].map((_, idx) => <CheckoutItemSkeleton key={idx} />)
                    : items.map((item) => (
                          <CheckoutItem
                              key={item.id}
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
                                  onClickCountButton(item.id, item.quantity, type)
                              }
                              onClickRemoveItem={() => removeCartItem(item.id)}
                              disabled={item.disabled}
                          />
                      ))}
            </div>
        </WhiteBlock>
    );
};
