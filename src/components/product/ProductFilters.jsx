import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Search, Filter, X } from "lucide-react";

export default function ProductFilters({ onApplyFilters, initialLimit }) {
  const { t } = useTranslation();

  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [limit, setLimit] = useState(initialLimit || 10);

  const handleApply = () => {
    onApplyFilters({
      search,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      limit: Number(limit),
      page: 1,
    });
  };

  const handleClear = () => {
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
    setLimit(10);
    onApplyFilters({
      search: "",
      minPrice: undefined,
      maxPrice: undefined,
      limit: 10,
      page: 1,
    });
  };

  return (
    <div className="bg-white p-4 border-b border-gray-100 flex flex-col md:flex-row gap-4 items-end md:items-center justify-between">
      <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto flex-1">
        <div className="relative w-full md:max-w-xs group">
          <div className="absolute inset-y-0 inset-s-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
          </div>
          <input
            type="text"
            placeholder={t("productFilter.searchProducts", "Search products...")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleApply()}
            className="block w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm font-medium bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-500/20 transition-all"
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <input
            type="number"
            placeholder={t("productFilter.minPrice", "Min $")}
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleApply()}
            className="w-full md:w-24 px-3 py-2 border border-gray-200 rounded-xl text-sm font-medium bg-gray-50 focus:outline-none focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-500/20"
          />
          <span className="text-gray-400">-</span>
          <input
            type="number"
            placeholder={t("productFilter.maxPrice", "Max $")}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleApply()}
            className="w-full md:w-24 px-3 py-2 border border-gray-200 rounded-xl text-sm font-medium bg-gray-50 focus:outline-none focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-500/20"
          />
        </div>
        <select
          value={limit}
          onChange={(e) => setLimit(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-xl text-sm font-medium bg-gray-50 focus:outline-none focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-500/20 cursor-pointer"
        >
          <option value="10">10 {t("productFilter.perPage", "per page")}</option>
          <option value="20">20 {t("productFilter.perPage", "per page")}</option>
          <option value="50">50 {t("productFilter.perPage", "per page")}</option>
        </select>
      </div>
      <div className="flex items-center gap-2 w-full md:w-auto justify-end">
        {(search || minPrice || maxPrice || limit !== 10) && (
          <button
            onClick={handleClear}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors focus:outline-none"
            title={t("productFilter.clearFilters", "Clear Filters")}
          >
            <X className="h-5 w-5" />
          </button>
        )}
        <button
          onClick={handleApply}
          className="flex items-center gap-2 bg-gray-900 hover:bg-black text-white px-4 py-2 rounded-xl text-sm font-bold transition-all shadow-sm focus:ring-4 focus:ring-gray-200"
        >
          <Filter className="h-4 w-4" />
          {t("productFilter.applyFilters", "Apply")}
        </button>
      </div>
    </div>
  );
}