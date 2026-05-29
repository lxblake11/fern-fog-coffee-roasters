import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="flex min-h-[60vh] flex-col items-center justify-center px-s2 text-center md:px-s7">
        <p className="mb-s2 font-mono text-mono uppercase text-graphite">
          404
        </p>
        <h1 className="mb-s4 max-w-[20ch] font-display text-story-head font-light text-ink">
          That page has gone cold.
        </h1>
        <p className="mb-s5 max-w-measure font-body italic text-graphite">
          The page you were after isn&apos;t here. The coffee still is.
        </p>
        <Link
          href="/shop"
          className="border border-ink px-s4 py-3 font-mono text-mono-tight uppercase text-ink transition-colors duration-200 hover:bg-ink hover:text-bone"
        >
          Browse the coffee
        </Link>
      </main>
      <Footer />
    </>
  );
}
