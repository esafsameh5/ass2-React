import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const mealsActive = location.pathname === "/" || location.pathname.startsWith("/meal/");

  const itemClass = (active) =>
    `flex w-full items-center gap-3 rounded-xl border px-4 py-2.5 text-base font-extrabold transition ${
      active
        ? "border-brand-500 bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-sm"
        : "border-slate-300 bg-slate-100 text-slate-800 hover:border-brand-500 hover:text-brand-600"
    }`;

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white px-4 py-3 md:hidden">
        <div className="mx-auto flex max-w-[1480px] items-center justify-between">
          <Link to="/" className="font-logo text-3xl text-brand-500">
            Recipe
          </Link>
          <Link to="/" className="rounded-lg bg-brand-500 px-3 py-2 text-xs font-black text-white">
            Meals
          </Link>
        </div>
      </header>

      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-slate-200 bg-[#eceff3] px-4 py-6 md:block">
        <Link to="/" className="inline-block font-logo text-6xl leading-none text-brand-500">
          Recipe
        </Link>
        <nav className="mt-9 space-y-2.5">
          <Link to="/" className={itemClass(mealsActive)}>
            <span className="h-2.5 w-2.5 rounded-full bg-current" />
            Meals
          </Link>
          <button type="button" className={itemClass(false)} disabled>
            <span className="h-2.5 w-2.5 rounded-full bg-current" />
            Ingredients
          </button>
          <button type="button" className={itemClass(false)} disabled>
            <span className="h-2.5 w-2.5 rounded-full bg-current" />
            Area
          </button>
        </nav>
      </aside>
    </>
  );
}
