import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import MealDetails from "./pages/MealDetails";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f2f3f5] font-body text-slate-900">
      <div className="mx-auto flex w-full max-w-[1480px] flex-1 md:flex">
        <Navbar />
        <main className="w-full flex-1 px-4 pb-10 pt-6 sm:px-6 md:pt-8 lg:px-8 lg:pl-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/meal/:id" element={<MealDetails />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>

      <footer className="border-t border-slate-200 bg-white/80">
        <div className="mx-auto w-full max-w-[1480px] px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <span className="font-logo text-3xl text-brand-500 sm:text-4xl">Recipe</span>
            <span className="text-xl font-black tracking-wide text-slate-700 sm:text-2xl">Route</span>
          </div>
          <p className="mt-2 text-center text-sm font-bold text-slate-500">
            © 2025 Esaf Sameh™. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
