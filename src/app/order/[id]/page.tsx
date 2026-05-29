import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default async function OrderConfirmation({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-2xl px-s2 py-s9 text-center md:px-s7">
        <p className="mb-s2 font-mono text-mono uppercase text-graphite">
          Order placed
        </p>
        <h1 className="mb-s4 font-display text-story-head font-light text-ink">
          Thank you.
        </h1>
        <p className="mb-s5 max-w-measure font-body italic text-graphite mx-auto">
          We&apos;ll have it on the cooling tray Tuesday morning, and on the
          truck by the afternoon.
        </p>
        <p className="font-mono text-mono-foot uppercase text-graphite">
          Order reference: {id}
        </p>
      </main>
      <Footer />
    </>
  );
}
