const ALL_CATEGORIES = "All";

export default function CategoryTabs({ categories, activeCategory, onSelect, loading }) {
  const tabButtonClass = (tab) =>
    `rounded-full border px-3 py-1.5 text-xs font-extrabold tracking-wide transition sm:px-4 ${
      activeCategory === tab
        ? "border-slate-900 bg-slate-900 text-white"
        : "border-slate-300 bg-white text-slate-500 hover:border-slate-500 hover:text-slate-700"
    }`;

  return (
    <div className="mb-6 flex flex-wrap gap-2.5">
      <button
        type="button"
        className={tabButtonClass(ALL_CATEGORIES)}
        onClick={() => onSelect(ALL_CATEGORIES)}
        disabled={loading}
      >
        All
      </button>

      {categories.map((category) => (
        <button
          key={category.idCategory}
          type="button"
          className={tabButtonClass(category.strCategory)}
          onClick={() => onSelect(category.strCategory)}
          disabled={loading}
        >
          {category.strCategory}
        </button>
      ))}
    </div>
  );
}
