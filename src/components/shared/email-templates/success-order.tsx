import { FC } from "react";
import type { CartItemDTO } from "@@/services/dto/cart.dto";
import { calcCartItemTotalPrice } from "@/lib";

interface ISuccessOrderTemplate {
    orderId: number;
    totalAmount: number;
    items: CartItemDTO[];
}

export const SuccessOrderTemplate: FC<ISuccessOrderTemplate> = ({ orderId, totalAmount, items }) => {
    return (
        <div>
            <h1>Дякуємо за покупку! ❤️‍🔥</h1>
            <p>Ваше замовлення №{orderId} успішно сплачене!</p>
            <hr />
            <p>
                <b>Загальна сума(з податками та доставкою): {totalAmount} ₴</b>
            </p>
            <b>Список товарів:</b>
            <ul>
                {items.map((item) => (
                    <li key={item.id}>
                        {item.productItem.product.name} ({item.quantity} шт) | {calcCartItemTotalPrice(item)} ₴
                    </li>
                ))}
            </ul>
        </div>
    );
};
