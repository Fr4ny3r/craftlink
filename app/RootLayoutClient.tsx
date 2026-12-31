import BarMenu from "./components/BarNav/BarMenu";
import SidebarList from "./components/BarNav/SidebarList";
import ProfileSection from "./components/profile/profileSection";
// import {UpdateOnline} from "./components/UpdateOnline";
import { auth } from "@/src/auth";
import { prisma } from "@/lib/prisma";


export default async function RootLayoutClient({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {  

  const session = await auth();


  

   const UpdateOnline = ()  =>
   prisma.playerProfile.update({
    where: { userId: session?.user?.id },
    data: { online: true  },

  });

    if (!session?.user?.id) {
    UpdateOnline();
  }


 return <>
    <BarMenu />
          <main className="gap-2 flex md:flex-row flex-col h-[calc(100vh-3rem)]  w-full justify-start">
        <SidebarList />
            <section className="flex justify-center  w-full lg:w-[calc(100vw-17rem)] h-[calc(100vh-3rem)] text-white transition">
              {children}
            </section>
      </main> 
  </>
}