import ProfileSection from "./components/profileSection";
import SidebarList from "./components/SidebarList";
import BarMenu from "./components/BarMenu";

export default function Home() {
  return (
    <>
    <BarMenu />
      <main className="gap-2 flex md:flex-row flex-col h-[calc(100vh-3rem)]  w-full justify-start">
        <SidebarList />
        <div className="flex text-3xl min-h-screen w-full">
          <ProfileSection />
        </div>
      </main>
    </>

  );
}
