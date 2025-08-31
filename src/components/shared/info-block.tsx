import { cn } from "@/lib/utils";
import { FC } from "react";
import { Title } from "./title";
import Link from "next/link";
import { Button } from "../ui";
import { ArrowLeft } from "lucide-react";

interface IInfoBlock {
    title: string;
    text: string;
    fromUrl?: string;
    className?: string;
    imageUrl?: string;
}

export const InfoBlock: FC<IInfoBlock> = ({ title, text, fromUrl, className, imageUrl }) => {
    return (
        <div className={cn(className, "flex items-center justify-between gap-12 w-[840px]")}>
            <div className="flex flex-col">
                <div className="w-[445px]">
                    <Title text={title} size="lg" className="font-extrabold" />
                    <p className="text-gray-400 text-lg">{text}</p>
                </div>

                <div className="flex gap-5 mt-11">
                    <Link href="/">
                        <Button variant="outline" className="h-12 gap-2">
                            <ArrowLeft />
                            На головну
                        </Button>
                    </Link>
                    <Link href="">
                        <Button variant="outline" className="h-12 text-gray-500 border-gray-400 hover:bg-gray-50">
                            Оновити
                        </Button>
                    </Link>
                </div>
            </div>
            <img src={imageUrl} alt={title} width={300} />
        </div>
    );
};
