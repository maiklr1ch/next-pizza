"use client";

import { FC, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";
import { signIn } from "next-auth/react";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import LoginForm from "./forms/login-form";
import RegisterForm from "./forms/register-form";

interface IAuthModal {
    open: boolean;
    onClose: () => void;
    className?: string;
}

export const AuthModal: FC<IAuthModal> = ({ open, onClose, className }) => {
    const [type, setType] = useState<"login" | "register">("login");

    const handleSwitchType = () => {
        setType(type === "login" ? "register" : "login");
    };

    const handleClose = () => {
        onClose();
    };

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className={cn(className, "w-[450px] bg-white p-10")}>
                <VisuallyHidden>
                    <DialogTitle>{type === "login" ? "Авторизація" : "Реєстрація"}</DialogTitle>
                    <DialogDescription>За допомогою пошти чи Google, GitHub</DialogDescription>
                </VisuallyHidden>
                {type === "login" ? <LoginForm onClose={handleClose} /> : <RegisterForm onClose={handleClose} />}
                <hr />
                <div className="flex gap-2">
                    <Button
                        variant="secondary"
                        type="button"
                        className="gap-2 h-12 p-2 flex-1"
                        onClick={() =>
                            signIn("github", {
                                callbackUrl: "/",
                                redirect: true,
                            })
                        }
                    >
                        <img className="w-6 h-6" src="https://github.githubassets.com/favicons/favicon.svg" />
                        GitHub
                    </Button>

                    <Button
                        variant="secondary"
                        type="button"
                        className="gap-2 h-12 p-2 flex-1"
                        onClick={() =>
                            signIn("google", {
                                callbackUrl: "/",
                                redirect: true,
                            })
                        }
                    >
                        <img className="w-6 h-6" src="https://fonts.gstatic.com/s/i/productlogos/googleg/v6/24px.svg" />
                        Google
                    </Button>
                </div>

                <Button variant="outline" onClick={handleSwitchType} type="button" className="h-12">
                    {type === "login" ? "Реєстрація" : "Вхід"}
                </Button>
            </DialogContent>
        </Dialog>
    );
};
