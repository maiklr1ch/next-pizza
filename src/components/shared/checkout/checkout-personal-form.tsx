import { FC } from "react";
import { WhiteBlock } from "../white-block";
import { FormInput } from "../form";
import { PhoneNumberInput } from "../phone-number-input";

interface ICheckoutPersonalForm {
    className?: string;
}

export const CheckoutPersonalForm: FC<ICheckoutPersonalForm> = ({ className }) => {
    return (
        <WhiteBlock title="2. Персональні дані" className={className}>
            <div className="grid grid-cols-2 gap-5">
                <FormInput name="firstName" className="text-md" placeholder="Ім'я" />
                <FormInput name="lastName" className="text-md" placeholder="Прізвище" />
                <FormInput name="email" className="text-md" placeholder="E-mail" />
                <PhoneNumberInput />
            </div>
        </WhiteBlock>
    );
};
