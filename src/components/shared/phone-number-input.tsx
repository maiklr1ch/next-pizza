"use client";

import { ChangeEvent, FC } from "react";
import { FormInput } from "./form";
import { cn } from "@/lib/utils";
import { useFormContext } from "react-hook-form";
import InputMask from "@mona-health/react-input-mask";

interface IPhoneNumberInput {
    className?: string;
}

export const PhoneNumberInput: FC<IPhoneNumberInput> = ({ className }) => {
    const { watch, setValue } = useFormContext();

    const value = watch("phone");
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => setValue("phone", e.target.value);

    return (
        <InputMask mask="+38 (099) 999-99-99" maskPlaceholder="_" value={value} onChange={handleChange}>
            <FormInput name="phone" placeholder="Номер телефону" className={cn("text-md", className)} />
        </InputMask>
    );
};
