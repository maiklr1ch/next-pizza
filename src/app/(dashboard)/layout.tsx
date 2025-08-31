import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Next Pizza | Панель управління",
    description: "Next Pizza - Керування властивостями піци",
};

export default function DashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return <main className="min-h-screen">{children}</main>;
}
