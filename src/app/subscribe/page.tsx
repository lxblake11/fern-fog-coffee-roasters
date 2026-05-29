import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SubscribeForm from "./SubscribeForm";
import { getProducts } from "@/lib/medusa";

export const metadata = {
  title: "The Standing Order — Fern & Fog Coffee Roasters",
  description: "Roasted the morning it ships. Set a cadence, choose a coffee, pause anytime.",
};

export default async function SubscribePage() {
  const products = await getProducts();
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-4xl px-s2 pb-s9 pt-s5 md:px-s7 md:pt-s7">
        <p className="mb-s2 font-mono text-mono uppercase text-graphite">
          The Standing Order
        </p>
        <h1 className="mb-s4 max-w-[20ch] font-display text-story-head font-light text-ink">
          Choose a roast. Set a cadence. We do the rest.
        </h1>
        <p className="mb-s7 max-w-measure font-body italic text-graphite">
          Roasted the morning it ships. Pause, skip, or rotate at any time.
        </p>
        <SubscribeForm products={products} />
      </main>
      <Footer />
    </>
  );
}
