import BarMenu from "./components/BarNav/BarMenu";
import SidebarList from "./components/BarNav/SidebarList";
import ProfileSection from "./components/profileSection";


export default function RootLayoutClient({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {  
 return <>
    <BarMenu />
          <main className="gap-2 flex md:flex-row flex-col h-[calc(100vh-3rem)]  w-full justify-start">
        <SidebarList />
            <section className="flex justify-center left- w-full lg:w-[calc(100vw-17rem)] h-[calc(100vh-3rem)] text-white transition">
              {children}
            </section>
      </main> 
  </>
}