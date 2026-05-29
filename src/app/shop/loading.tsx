import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { GridSkeleton } from "@/components/Skeleton";

export default function ShopLoading() {
  return (
    <>
      <Nav />
      <main className="px-s2 pb-s9 pt-s5 md:px-s7 md:pt-s7">
        <div className="mb-s5">
          <div className="mb-s2 h-[2.2rem] w-48 bg-paper" />
          <div className="h-[1rem] w-80 max-w-full bg-paper" />
        </div>
        <div className="mb-s5 h-[1px] w-full bg-rule" />
        <GridSkeleton count={6} />
      </main>
      <Footer />
    </>
  );
}
