import Navbar from './Navbar';
import Footer from './Footer';
import AmbientBackground from './ui/AmbientBackground';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[#050507] text-white relative flex flex-col selection:bg-blue-500/25">
      <AmbientBackground />
      <Navbar />
      <main className="flex-grow relative z-10">{children}</main>
      <Footer />
    </div>
  );
}
