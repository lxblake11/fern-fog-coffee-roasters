import { notFound } from "next/navigation";
import { products } from "@/lib/products";
import { getProduct } from "@/lib/medusa";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ProductDetail from "@/components/ProductDetail";

export function generateStaticParams() {
  return products.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = await getProduct(handle);
  if (!product) return { title: "Not found — Fern & Fog" };
  return {
    title: `${product.name} — Fern & Fog Coffee Roasters`,
    description: `${product.origin}. ${product.notes}`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = await getProduct(handle);
  if (!product) notFound();

  return (
    <SmoothScroll>
      <Nav />
      <main>
        <ProductDetail product={product} />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
