import { FC } from "react";
import { FormInput } from "./form";
import { cn } from "@/lib/utils";

interface IAddressInput {
    className?: string;
}

export const AddressInput: FC<IAddressInput> = ({ className }) => {
    return <FormInput name="address" className={cn(className, "text-md")} placeholder="Адреса" />
};
