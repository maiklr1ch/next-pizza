import { FC } from "react";
import { WhiteBlock } from "../white-block";
import { FormTextarea } from "../form";
import { AddressInput } from "../address-input";

interface ICheckoutAddressForm {
    className?: string;
}

export const CheckoutAddressForm: FC<ICheckoutAddressForm> = ({ className }) => {
    return (
        <WhiteBlock title="3. Адреса доставки" className={className}>
            <div className="flex flex-col gap-5">
                <AddressInput />
                <FormTextarea
                    name="comment"
                    className="text-base"
                    rows={5}
                    placeholder="Вкажіть тут додаткову інформацію для кур'єра"
                />
            </div>
        </WhiteBlock>
    );
};
