import { Outlet } from "react-router-dom";
import Navbar from "../Common/Navbar/Navbar";
import Footer from "../Common/Footer/Footer";

const Root = () => {
  return (
    <div className="flex flex-col min-h-screen text-gray-100 bg-[#0a0a0a]">
      <Navbar />
      <main className="flex-1 min-h-screen bg-gradient-to-b from-black via-[#0A0A2A] to-[#02010A] text-gray-200">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Root;
