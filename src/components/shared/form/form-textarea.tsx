"use client";

import { cn } from "@/lib/utils";
import { FC, TextareaHTMLAttributes } from "react";
import { RequiredSymbol } from "../required-symbol";
import { Textarea } from "@/components/ui";
import { ErrorText } from "../error-text";
import { ClearButton } from "../clear-button";
import { useFormContext } from "react-hook-form";

interface IFormTextarea extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    name: string;
    label?: string;
    required?: boolean;
    className?: string;
}

export const FormTextarea: FC<IFormTextarea> = ({ name, label, required, className, ...props }) => {
    const {
        register,
        formState: { errors },
        watch,
        setValue,
    } = useFormContext();

    const value = watch(name);
    const errorText = errors[name]?.message as string;

    const onClickClear = () => setValue(name, "", { shouldValidate: true });

    return (
        <div className={className}>
            {label && (
                <p className="font-medium mb-1.5">
                    {label} {required && <RequiredSymbol />}
                </p>
            )}

            <div className="relative ">
                <Textarea
                    className={cn("h-12 text-md scrollbar", errorText && "border border-red-500")}
                    {...register(name)}
                    {...props}
                />

                {value && <ClearButton onClick={onClickClear} />}
            </div>

            {errorText && <ErrorText text={errorText} className="mt-2" />}
        </div>
    );
};
