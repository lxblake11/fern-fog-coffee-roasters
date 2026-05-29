import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Manifesto from "@/components/Manifesto";
import Lineup from "@/components/Lineup";
import Divider from "@/components/Divider";
import StandingOrder from "@/components/StandingOrder";
import Story from "@/components/Story";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <Nav />
      <main>
        <Manifesto />
        <Lineup />
        <Divider />
        <StandingOrder />
        <Divider />
        <Story />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
