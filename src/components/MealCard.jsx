import { Link } from "react-router-dom";

export default function MealCard({ meal }) {
  return (
    <article className="group rounded-[22px] bg-white p-4 shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-card">
      <Link
        to={`/meal/${meal.idMeal}`}
        className="mx-auto block h-32 w-32 overflow-hidden rounded-full border-4 border-white shadow-md sm:h-36 sm:w-36"
      >
        <img src={meal.strMealThumb} alt={meal.strMeal} loading="lazy" className="h-full w-full object-cover" />
      </Link>

      <div className="mt-4 flex flex-col items-center text-center">
        <h3 className="w-full text-base font-extrabold leading-snug text-slate-900">{meal.strMeal}</h3>
        <p className="mt-2 text-xs font-bold text-emerald-600">{meal.strArea || meal.areaLabel || "Various"}</p>
        <Link
          to={`/meal/${meal.idMeal}`}
          className="mt-3 inline-flex rounded-full bg-emerald-400 px-4 py-1.5 text-[11px] font-black text-white transition hover:bg-emerald-500"
        >
          View Recipe
        </Link>
      </div>
    </article>
  );
}
