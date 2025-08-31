"use client";

import { FC, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AuthModal, CartButton, Container, ProfileButton, SearchInput } from "../shared";
import { cn } from "@/lib/utils";

interface IHeader {
    hasSearch?: boolean;
    hasCart?: boolean;
    className?: string;
}

export const Header: FC<IHeader> = ({ hasSearch = true, hasCart = true, className }) => {
    const [openAuthModal, setOpenAuthModal] = useState(false);

    return (
        <header className={cn("border-b", className)}>
            <Container className="flex items-center justify-between py-8">
                {/* Левая часть */}
                <Link href="/">
                    <div className="flex items-center gap-4">
                        <Image src="/logo.png" alt="Logo" width={35} height={35} />
                        <div>
                            <h1 className="text-2xl uppercase font-black">Next Pizza</h1>
                            <p className="text-sm text-gray-400 leading-3">смачніше не знайдеш</p>
                        </div>
                    </div>
                </Link>

                {hasSearch && (
                    <div className="flex-1 mx-10">
                        <SearchInput />
                    </div>
                )}

                {/* Правая часть */}
                <div className="flex items-center gap-4">
                    <AuthModal open={openAuthModal} onClose={() => setOpenAuthModal(false)} />

                    <ProfileButton onClickSignIn={() => setOpenAuthModal(true)} />

                    {hasCart && <CartButton />}
                </div>
            </Container>
        </header>
    );
};
