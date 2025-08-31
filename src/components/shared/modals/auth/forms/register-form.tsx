"use client";

import { FC } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { registerFormSchema, type RegisterFormValues } from "./schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { FormInput } from "@/components/shared/form";
import { Button } from "@/components/ui";
import { Title } from "@/components/shared/title";
import { registerUser } from "@/app/actions";

interface IRegisterForm {
    onClose?: VoidFunction;
}

const RegisterForm: FC<IRegisterForm> = ({ onClose }) => {
    const form = useForm<RegisterFormValues>({
        resolver: zodResolver(registerFormSchema),
        defaultValues: {
            fullName: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
    });

    const onSubmit = async (data: RegisterFormValues) => {
        try {
            const success = await registerUser({
                email: data.email,
                fullName: data.fullName,
                password: data.password,
            });

            if(!success) throw new Error("Cannot create account")

            toast.success("Ви успішно зареєстрували акаунт❤️‍🔥\nПідтвердіть свою пошту");
            onClose?.();
        } catch (err) {
            console.log("[Register error] ", err);
            toast.error("Користувач з таким E-Mail вже існує");
        }
    };

    return (
        <FormProvider {...form}>
            <form className="flex flex-col gap-5" onSubmit={form.handleSubmit(onSubmit)}>
                <Title text="Реєстрація акаунту" size="md" className="font-bold" />
                <FormInput name="email" label="E-Mail" required />
                <FormInput name="fullName" label="Повне ім'я" required />
                <FormInput name="password" label="Пароль" type="password" required />
                <FormInput name="confirmPassword" label="Повторіть пароль" type="password" required />

                <Button loading={form.formState.isSubmitting} className="h-12 text-base" type="submit">
                    Зареєструватись
                </Button>
            </form>
        </FormProvider>
    );
};

export default RegisterForm;
