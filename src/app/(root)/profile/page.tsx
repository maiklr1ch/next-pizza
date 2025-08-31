import { Container, ProfileForm, Title } from "@/components";
import { getUserSession } from "@/lib";
import { prisma } from "@@/prisma/prisma-client";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
    const currentUser = await getUserSession()

    if(!currentUser)
        return redirect('/unauthorized')

    const user = await prisma.user.findFirst({ where: { id: +currentUser.id } })

    if(!user)
        return redirect('/unauthorized')

    return <ProfileForm data={user} />;
}
