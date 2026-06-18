import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

interface Props {
  children: React.ReactNode;
}

export default function MainLayout({
  children,
}: Props) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}