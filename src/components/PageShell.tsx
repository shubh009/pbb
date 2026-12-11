import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/** Standard chrome for every page except the homepage (which mounts its own intro). */
export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
