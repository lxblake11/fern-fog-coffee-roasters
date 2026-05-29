import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ShopGrid from "@/components/ShopGrid";
import { getProducts } from "@/lib/medusa";

export const metadata = {
  title: "All coffee — Fern & Fog Coffee Roasters",
  description: "The full lineup — single origins and house blends, roasted to order in Southeast Portland.",
};

export default async function ShopPage() {
  return (
    <SmoothScroll>
      <Nav />
      <main>
        <ShopGrid products={await getProducts()} />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
