"use client";

import { cn } from "@/lib/utils";
import { Api } from "@@/services/api-client";
import type { IStory } from "@@/services/stories";
import { FC, useEffect, useRef, useState } from "react";
import { Container } from "./container";
import { X } from "lucide-react";
import ReactStories from "react-insta-stories";
import { useClickAway, useKey } from "react-use";

interface IStories {
    className?: string;
}

export const Stories: FC<IStories> = ({ className }) => {
    const [stories, setStories] = useState<IStory[]>([]);
    const [open, setOpen] = useState<boolean>(false);
    const [selectedStory, setSelectedStory] = useState<IStory>();
    const ref = useRef<HTMLDivElement>(null);

    useClickAway(ref, () => setOpen(false));
    useKey("Escape", () => setOpen(false));

    useEffect(() => {
        async function fetchStories() {
            const data = await Api.stories.getAll();
            setStories(data);
        }

        fetchStories();
    }, []);

    const onClickStory = (story: IStory) => {
        setSelectedStory(story);

        if (story.items.length) setOpen(true);
    };

    return (
        <Container className={cn("flex items-center justify-between gap-2 my-10", className)}>
            {!stories.length &&
                [...Array(6)].map((_, idx) => (
                    <div key={idx} className="w-[200px] h-[250px] bg-gray-200 rounded-md animate-pulse" />
                ))}

            {stories.map((story) => (
                <img
                    key={story.id}
                    src={story.previewImageUrl}
                    width={200}
                    height={250}
                    className="cursor-pointer rounded-md"
                    onClick={() => onClickStory(story)}
                />
            ))}

            {open && selectedStory && (
                <div className="absolute left-0 top-0 w-full h-full bg-black/80 flex items-center justify-center z-30">
                    <div className="relative w-[520px]">
                        <button className="absolute -right-10 -top-5 z-30" onClick={() => setOpen(false)}>
                            <X className="absolute top-0 right-0 w-8 h-8 text-white/50" />
                        </button>

                        <div ref={ref}>
                            <ReactStories
                                stories={selectedStory?.items.map((item) => ({ url: item.sourceUrl }))}
                                defaultInterval={3000}
                                width={520}
                                height={800}
                                onAllStoriesEnd={() => setOpen(false)}
                            />
                        </div>
                    </div>
                </div>
            )}
        </Container>
    );
};
