import { useEffect, useMemo, useState } from "react";
import CategoryTabs from "../components/CategoryTabs";
import MealCard from "../components/MealCard";
import {
  fetchCategories,
  fetchDefaultMeals,
  fetchMealsByCategory,
} from "../services/api";

const ALL_CATEGORIES = "All";

function MealsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="rounded-[22px] bg-white p-4 ring-1 ring-slate-200">
          <div className="mx-auto h-32 w-32 animate-pulse rounded-full bg-slate-200 sm:h-36 sm:w-36" />
          <div className="mx-auto mt-4 h-4 w-3/4 animate-pulse rounded bg-slate-200" />
          <div className="mx-auto mt-2 h-3 w-1/2 animate-pulse rounded bg-slate-200" />
          <div className="mx-auto mt-3 h-7 w-28 animate-pulse rounded-full bg-slate-200" />
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORIES);
  const [meals, setMeals] = useState([]);
  const [refreshMealsKey, setRefreshMealsKey] = useState(0);
  const [loadingMeals, setLoadingMeals] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [mealsError, setMealsError] = useState("");
  const [categoriesError, setCategoriesError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadCategories() {
      setLoadingCategories(true);
      setCategoriesError("");

      try {
        const result = await fetchCategories();
        if (!ignore) {
          setCategories(result);
        }
      } catch {
        if (!ignore) {
          setCategoriesError("Failed to load categories.");
        }
      } finally {
        if (!ignore) {
          setLoadingCategories(false);
        }
      }
    }

    loadCategories();

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    let ignore = false;

    async function loadMeals() {
      setLoadingMeals(true);
      setMealsError("");

      try {
        const result =
          activeCategory === ALL_CATEGORIES
            ? await fetchDefaultMeals()
            : await fetchMealsByCategory(activeCategory);

        if (!ignore) {
          setMeals(result);
        }
      } catch {
        if (!ignore) {
          setMealsError("Failed to load meals. Please try again.");
          setMeals([]);
        }
      } finally {
        if (!ignore) {
          setLoadingMeals(false);
        }
      }
    }

    loadMeals();

    return () => {
      ignore = true;
    };
  }, [activeCategory, refreshMealsKey]);

  const displayMeals = useMemo(
    () =>
      meals.map((meal) => ({
        ...meal,
        areaLabel:
          meal.strArea || (activeCategory === ALL_CATEGORIES ? "World Cuisine" : activeCategory),
      })),
    [activeCategory, meals]
  );

  return (
    <section className="md:pt-1">
      <div className="mb-4">
        <h1 className="font-logo text-4xl leading-tight text-brand-500 sm:text-5xl">
          Learn, Cook, Eat Your Food
        </h1>
      </div>

      <CategoryTabs
        categories={categories}
        activeCategory={activeCategory}
        onSelect={setActiveCategory}
        loading={loadingMeals || loadingCategories}
      />

      {categoriesError ? (
        <div className="mb-5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-bold text-amber-800">
          {categoriesError}
        </div>
      ) : null}

      {loadingMeals ? <MealsSkeleton /> : null}

      {!loadingMeals && mealsError ? (
        <div className="rounded-3xl border border-red-300 bg-red-50 p-6 text-center">
          <p className="font-semibold text-red-700">{mealsError}</p>
          <button
            type="button"
            className="mt-4 rounded-full bg-red-600 px-5 py-2 text-sm font-extrabold text-white hover:bg-red-700"
            onClick={() => setRefreshMealsKey((current) => current + 1)}
          >
            Retry
          </button>
        </div>
      ) : null}

      {!loadingMeals && !mealsError && meals.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-slate-600">
          No meals found for this category.
        </div>
      ) : null}

      {!loadingMeals && !mealsError && meals.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 pt-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4">
          {displayMeals.map((meal) => (
            <MealCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
