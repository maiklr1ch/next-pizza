"use client"

import { FC } from "react";
import toast from "react-hot-toast";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { loginFormSchema, type LoginFormValues } from "./schemas";
import { Title, FormInput, Button } from "@/components";

interface ILoginForm {
    onClose?: VoidFunction;
}

const LoginForm: FC<ILoginForm> = ({ onClose }) => {
    const form = useForm<LoginFormValues>({
        resolver: zodResolver(loginFormSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = async (data: LoginFormValues) => {
        try {
            const resp = await signIn("credentials", {
                ...data,
                redirect: false,
            });

            if (!resp?.ok) throw Error("Unauthorized");

            toast.success("Ви успішно увійшли в акаунт");
            onClose?.();
        } catch (err) {
            console.log("[Login error] ", err);
            toast.error("Неправильний E-Mail або пароль");
        }
    };

    return (
        <FormProvider {...form}>
            <form className="flex flex-col gap-5" onSubmit={form.handleSubmit(onSubmit)}>
                <div className="flex justify-between items-center">
                    <div className="mr-2">
                        <Title text="Вхід в акаунт" size="md" className="font-bold" />
                        <p className="text-gray-400">Введіть свою пошту, щоб увійти в свій акаунт</p>
                    </div>
                    <img src="/assets/images/phone-icon.png" alt="Phone icon" width={60} height={60} />
                </div>
                <FormInput name="email" label="E-Mail" required />
                <FormInput name="password" label="Пароль" type="password" required />

                <Button loading={form.formState.isSubmitting} className="h-12 text-base" type="submit">
                    Увійти
                </Button>
            </form>
        </FormProvider>
    );
};

export default LoginForm;
