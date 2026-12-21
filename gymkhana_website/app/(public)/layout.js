import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PublicLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header: overlays the hero on the home page, sits in the flow elsewhere
          (its nav bar is sticky), so no top padding is needed here. */}
      <Navbar />

      <main className="relative z-10 flex-grow">{children}</main>

      <Footer />
    </div>
  );
}
