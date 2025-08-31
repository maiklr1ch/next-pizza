"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@@/hooks";
import { useForm, SubmitHandler, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    CheckoutAddressForm,
    CheckoutCart,
    CheckoutPersonalForm,
    CheckoutSidebar,
    Container,
    Title,
} from "@/components";
import { checkoutFormSchema, type CheckoutFormValues } from "@/components";
import { createOrder } from "@/app/actions";
import toast from "react-hot-toast";
import { useSession } from "next-auth/react";
import { Api } from "@@/services/api-client";

export default function CheckoutPage() {
    const router = useRouter();
    const [submitting, setSubmitting] = useState(false);
    const { data: session } = useSession();
    const { items, totalAmount, loading, removeCartItem, updateItemQuantity } = useCart();

    const form = useForm<CheckoutFormValues>({
        resolver: zodResolver(checkoutFormSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            address: "",
            comment: "",
        },
    });

    const onSubmit: SubmitHandler<CheckoutFormValues> = async (data) => {
        try {
            setSubmitting(true);
            const url = await createOrder(data);

            toast.success("Замовлення успішно створене! Переходимо до оплати😊");

            if (url) location.href = url;
        } catch (e) {
            console.log(e);
            toast.error("Не вдалось створити замовлення");
            setSubmitting(false);
        }
    };

    const handleClickCountButton = (id: number, quantity: number, type: "plus" | "minus") => {
        const newQuantity = quantity + (type === "plus" ? 1 : -1);
        updateItemQuantity(id, newQuantity);
    };

    useEffect(() => {
        if (!items.length && !loading) 
            router.replace("/");
    }, [items]);

    useEffect(() => {
        async function fetchUserInfo() {
            const data = await Api.user.getMe();
            const [firstName, lastName] = data.fullName.split(" ");

            form.setValue("firstName", firstName);
            form.setValue("email", data.email);
            if (lastName) form.setValue("lastName", lastName);
        }

        if (session) fetchUserInfo();
    }, [session]);

    return (
        <Container>
            <Title text="Оформлення замовлення" className="text-[36px] my-8 font-extrabold" />

            <FormProvider {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <div className="flex gap-10">
                        {/* Левая часть */}
                        <div className="flex flex-col gap-10 mb-20 flex-1">
                            <CheckoutCart
                                items={items}
                                onClickCountButton={handleClickCountButton}
                                removeCartItem={removeCartItem}
                                loading={loading}
                            />

                            <CheckoutPersonalForm
                                className={loading && !items.length ? "opacity-40 pointer-events-none" : ""}
                            />

                            <CheckoutAddressForm
                                className={loading && !items.length ? "opacity-40 pointer-events-none" : ""}
                            />
                        </div>

                        {/* Правая часть */}
                        <div className="w-[450px]">
                            <CheckoutSidebar totalAmount={totalAmount} loading={loading || submitting} />
                        </div>
                    </div>
                </form>
            </FormProvider>
        </Container>
    );
}
