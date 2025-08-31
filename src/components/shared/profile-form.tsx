"use client"

import { FC } from "react";
import { Container } from "./container";
import { Title } from "./title";
import { User } from "@prisma/client";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileFormSchema, type ProfileFormValues } from "./modals/auth/forms/schemas";
import toast from "react-hot-toast";
import { signOut } from "next-auth/react";
import { FormInput } from "./form";
import { Button } from "../ui";
import { updateUserInfo } from "@/app/actions";

interface IProfileForm {
    data: User;
}

export const ProfileForm: FC<IProfileForm> = ({ data }) => {
    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(profileFormSchema),
        defaultValues: {
            fullName: data.fullName,
            email: data.email,
            password: "",
            confirmPassword: "",
        },
    });

    const onSubmit = async (data: ProfileFormValues) => {
        try {
            await updateUserInfo({
                email: data.email,
                fullName: data.fullName,
                password: data.password,
            });

            toast.success("Дані профіля оновлено 📝");
        } catch (err) {
            return toast.error("Помилка при оновлені даних профіля");
        }
    };

    const onClickSignOut = () => {
        signOut({
            callbackUrl: "/",
        });
    };

    return (
        <Container className="my-10">
            <Title text={`Особисті дані | #${data.id}`} className="font-bold" size="md" />

            <FormProvider {...form}>
                <form className="flex flex-col gap-5 w-96 mt-10" onSubmit={form.handleSubmit(onSubmit)}>
                    <FormInput name="email" label="E-Mail" />
                    <FormInput name="fullName" label="Повне ім'я" />

                    <FormInput name="password" label="Новий пароль" type="password" />
                    <FormInput name="confirmPassword" label="Повторіть пароль" type="password" />

                    <Button loading={form.formState.isSubmitting} className="text-base mt-10" type="submit">
                        Зберегти
                    </Button>

                    <Button
                        variant="secondary"
                        onClick={onClickSignOut}
                        loading={form.formState.isSubmitting}
                        className="text-base"
                        type="button"
                    >
                        Вийти
                    </Button>
                </form>
            </FormProvider>
        </Container>
    );
};
