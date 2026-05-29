import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function ProductLoading() {
  return (
    <>
      <Nav />
      <main className="grid grid-cols-1 gap-s5 px-s2 pb-s9 pt-s5 md:grid-cols-2 md:gap-s7 md:px-s7 md:pt-s7">
        <div className="aspect-[4/5] border border-rule bg-paper" aria-hidden="true" />
        <div aria-hidden="true">
          <div className="mb-2 h-[0.66rem] w-1/3 bg-paper" />
          <div className="mb-s4 h-[2.2rem] w-2/3 bg-paper" />
          <div className="mb-s4 h-[1rem] w-1/2 bg-paper" />
          <div className="mb-s4 h-[3rem] w-full border-y border-rule bg-paper" />
          <div className="mb-s4 h-[2rem] w-2/3 bg-paper" />
          <div className="h-[3rem] w-full bg-paper" />
        </div>
      </main>
      <Footer />
    </>
  );
}
