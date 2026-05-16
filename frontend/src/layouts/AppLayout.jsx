import { Outlet } from "react-router-dom";
import { Navbar } from "../components/layout/Navbar.jsx";

export const AppLayout = () => (
  <div className="min-h-screen">
    <Navbar />
    <main className="mx-auto max-w-7xl px-4 py-6">
      <Outlet />
    </main>
  </div>
);
