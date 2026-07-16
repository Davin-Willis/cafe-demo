import { Footer } from "@/components/footer";
import { Gallery } from "@/components/gallery";
import { Menu } from "@/components/menu";
import { Roast } from "@/components/roast";
import { SidePanel } from "@/components/side-panel";
import { Visit } from "@/components/visit";

export default function Home() {
  return (
    <>
      <SidePanel />
      <main className="lg:ml-[40%]">
        <Menu />
        <Roast />
        <Gallery />
        <Visit />
        <Footer />
      </main>
    </>
  );
}
