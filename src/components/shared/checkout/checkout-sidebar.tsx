import { FC } from "react";
import { WhiteBlock } from "../white-block";
import { CheckoutItemDetails } from "../checkout-item-details";
import { Button, Skeleton } from "../../ui";
import { ArrowRight, Package, Percent, Truck } from "lucide-react";
import { calcTotalCartPrice, formatPriceValue } from "@/lib";
import { cn } from "@/lib/utils";
import { DELIVERY_PRICE } from "@@/constants/payment";

interface ICheckoutSidebar {
    totalAmount: number;
    loading?: boolean;
    className?: string;
}

export const CheckoutSidebar: FC<ICheckoutSidebar> = ({ totalAmount, className, loading }) => {
    const { totalPrice, vatPrice } = calcTotalCartPrice(totalAmount)

    return (
        <WhiteBlock className={cn("p-6 sticky top-4", className)}>
            <div className="flex flex-col gap-1 mb-6">
                <span className="text-xl">Всього:</span>
                {loading ? (
                    <Skeleton className="w-48 h-11" />
                ) : (
                    <span className="h-11 text-4xl font-extrabold">{formatPriceValue(totalPrice)} ₴</span>
                )}
            </div>

            <CheckoutItemDetails
                title={
                    <div className="flex items-center gap-2">
                        <Package size={18} className="text-gray-300" />
                        Вартість кошику:
                    </div>
                }
                value={loading ? <Skeleton className="w-16 h-6 rounded-[6px]" /> : `${formatPriceValue(totalAmount)} ₴`}
            />

            <CheckoutItemDetails
                title={
                    <div className="flex items-center gap-2">
                        <Percent size={18} className="text-gray-300" />
                        Податки:
                    </div>
                }
                value={loading ? <Skeleton className="w-16 h-6 rounded-[6px]" /> : `${formatPriceValue(vatPrice)} ₴`}
            />

            <CheckoutItemDetails
                title={
                    <div className="flex items-center gap-2">
                        <Truck size={18} className="text-gray-300" />
                        Доставка:
                    </div>
                }
                value={
                    loading ? <Skeleton className="w-16 h-6 rounded-[6px]" /> : `${formatPriceValue(DELIVERY_PRICE)} ₴`
                }
            />

            <Button loading={loading} type="submit" className="w-full h-14 rounded-2xl mt-6 text-base font-bold">
                Перейти до сплати
                <ArrowRight size={20} className="ml-2" />
            </Button>
        </WhiteBlock>
    );
};
