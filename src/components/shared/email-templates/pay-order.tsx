import { FC } from "react";

interface IPayOrderTemplate {
    orderId: number;
    totalAmount: number;
    paymentUrl: string;
}

export const PayOrderTemplate: FC<IPayOrderTemplate> = ({ orderId, totalAmount, paymentUrl }) => {
    return (
        <div>
            <h1>Замовлення №{orderId}</h1>

            <p>
                Сплатіть замовлення на суму <b>{totalAmount} ₴</b>.
                <br />
                Перейдіть <a href={paymentUrl}>за цим посиланням</a> для сплати замовлення.
            </p>
        </div>
    );
};
