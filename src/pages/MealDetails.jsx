import { Link, useParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import LoadingState from "../components/LoadingState";
import { fetchMealById } from "../services/api";

function extractIngredients(meal) {
  const result = [];

  for (let index = 1; index <= 20; index += 1) {
    const ingredient = meal[`strIngredient${index}`]?.trim();
    const measure = meal[`strMeasure${index}`]?.trim();

    if (ingredient) {
      result.push(`${measure ? `${measure} ` : ""}${ingredient}`.trim());
    }
  }

  return result;
}

export default function MealDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function loadMeal() {
      setLoading(true);
      setError("");
      setNotFound(false);

      try {
        const result = await fetchMealById(id);

        if (!ignore) {
          if (!result) {
            setNotFound(true);
            setMeal(null);
          } else {
            setMeal(result);
          }
        }
      } catch {
        if (!ignore) {
          setError("Failed to load meal details.");
          setMeal(null);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadMeal();

    return () => {
      ignore = true;
    };
  }, [id]);

  const ingredients = useMemo(() => (meal ? extractIngredients(meal) : []), [meal]);

  if (loading) {
    return <LoadingState label="Loading meal details..." />;
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-red-300 bg-red-50 p-6 text-center">
        <p className="font-bold text-red-700">{error}</p>
        <Link
          to="/"
          className="mt-4 inline-flex rounded-full bg-red-600 px-4 py-2 text-sm font-extrabold text-white hover:bg-red-700"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  if (notFound || !meal) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center">
        <h2 className="text-2xl font-extrabold text-slate-900">Meal not found</h2>
        <Link
          to="/"
          className="mt-4 inline-flex rounded-full bg-brand-600 px-5 py-2 text-sm font-extrabold text-white hover:bg-brand-700"
        >
          Go Home
        </Link>
      </div>
    );
  }

  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8">
      <Link to="/" className="mb-5 inline-flex text-sm font-extrabold text-brand-600 hover:text-brand-700">
        {"<"} Back to Meals
      </Link>

      <div className="grid gap-8 lg:grid-cols-[380px,1fr]">
        <div className="overflow-hidden rounded-3xl border border-slate-200">
          <img src={meal.strMealThumb} alt={meal.strMeal} className="h-full w-full object-cover" />
        </div>

        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">{meal.strMeal}</h1>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-brand-100 px-3 py-1 text-sm font-bold text-brand-700">
              Category: {meal.strCategory}
            </span>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-700">
              Area: {meal.strArea}
            </span>
          </div>

          <div className="mt-6">
            <h2 className="mb-2 text-xl font-extrabold text-slate-900">Instructions</h2>
            <p className="whitespace-pre-line leading-7 text-slate-700">{meal.strInstructions}</p>
          </div>

          <div className="mt-6">
            <h2 className="mb-2 text-xl font-extrabold text-slate-900">Ingredients</h2>
            <div className="recipe-paper overflow-hidden rounded-2xl">
              <ul>
                {ingredients.map((item) => (
                  <li key={item} className="recipe-paper-item">
                    <span className="recipe-paper-dot" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
