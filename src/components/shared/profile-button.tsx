import type { FC } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Button } from "../ui";
import { CircleUser, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface IProfileButton {
    onClickSignIn?: () => void;
    className?: string;
}

export const ProfileButton: FC<IProfileButton> = ({ className, onClickSignIn }) => {
    const { data: session, status } = useSession();

    const isLoading = status === "loading";

    return !session ? (
        <Button
            loading={isLoading}
            variant="outline"
            className={cn("w-28 flex items-center gap-1", { "text-white border-none bg-gray-200": isLoading })}
            onClick={onClickSignIn}
        >
            <User size={16} />
            Увійти
        </Button>
    ) : (
        <Link href="/profile">
            <Button variant="secondary" className="flex items-center gap-1.5">
                <CircleUser size={18} />
                Профіль
            </Button>
        </Link>
    );
};
