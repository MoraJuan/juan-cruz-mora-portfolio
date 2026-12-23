import { ChatFab } from "@/components/ChatFab";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export default function PortfolioLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      <main id="contenido" className="flex-1">
        {children}
      </main>
      <Footer />
      <ChatFab />
    </>
  );
}
