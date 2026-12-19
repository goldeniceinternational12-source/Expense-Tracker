import { Filter } from "lucide-react";

export default function CategoryFilter({
  transactions,
  selectedCategory,
  onCategoryChange,
}) {
  const categories = [
    ...new Set(transactions.map((item) => item.category)),
  ].sort();

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Filter size={18} className="text-slate-500" />

      <label htmlFor="category-filter" className="text-sm font-medium">
        Filter:
      </label>

      <select
        id="category-filter"
        value={selectedCategory}
        onChange={(event) => onCategoryChange(event.target.value)}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
      >
        <option value="All">All Categories</option>

        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      {selectedCategory !== "All" && (
        <button
          type="button"
          onClick={() => onCategoryChange("All")}
          className="text-sm font-medium text-teal-700 hover:underline"
        >
          Reset
        </button>
      )}
    </div>
  );
}