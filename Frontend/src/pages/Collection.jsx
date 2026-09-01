import { useContext, useMemo, useCallback, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assests";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relavent");

  // 🧩 useCallback to memoize handlers
  const toggleCategory = useCallback((e) => {
    const value = e.target.value;
    setCategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  }, []);

  const toggleSubCategory = useCallback((e) => {
    const value = e.target.value;
    setSubCategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  }, []);

  // ⚡ useMemo to filter + sort efficiently
  const filteredProducts = useMemo(() => {
    let filtered = products.filter((item) => {
      const matchSearch =
        !showSearch || !search
          ? true
          : item.name.toLowerCase().includes(search.toLowerCase());
      const matchCategory =
        category.length === 0 || category.includes(item.category);
      const matchSubCategory =
        subCategory.length === 0 || subCategory.includes(item.subCategory);
      return matchSearch && matchCategory && matchSubCategory;
    });

    if (sortType === "low-high") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortType === "high-low") {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [products, category, subCategory, search, showSearch, sortType]);

  return (
    <div className="flex flex-col sm:flex-row gap-4 pt-10 border-t border-gray-200">
      {/* Left Sidebar (Filters) */}
      <aside className="min-w-60">
        <p
          onClick={() => setShowFilter((prev) => !prev)}
          className="my-2 text-xl flex items-center cursor-pointer gap-2"
        >
          FILTERS{" "}
          <img
            className={`h-3 sm:hidden transition-transform ${
              showFilter ? "rotate-90" : ""
            }`}
            src={assets.back_icon}
            alt="toggle"
          />
        </p>

        {/* Category Filter */}
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${
            showFilter ? "block" : "hidden sm:block"
          }`}
        >
          <p className="mb-3 text-sm font-medium">CATEGORIES</p>
          {["Men", "Women", "Kids", "Shoes"].map((cat) => (
            <label key={cat} className="flex gap-2 text-sm text-gray-700">
              <input
                className="w-3"
                type="checkbox"
                value={cat}
                onChange={toggleCategory}
                checked={category.includes(cat)}
              />
              {cat}
            </label>
          ))}
        </div>

        {/* Subcategory Filter */}
        <div
          className={`border border-gray-300 pl-5 py-3 my-5 ${
            showFilter ? "block" : "hidden sm:block"
          }`}
        >
          <p className="mb-3 text-sm font-medium">TYPES</p>
          {["Topwear", "Bottomwear", "Winterwear"].map((sub) => (
            <label key={sub} className="flex gap-2 text-sm text-gray-700">
              <input
                className="w-3"
                type="checkbox"
                value={sub}
                onChange={toggleSubCategory}
                checked={subCategory.includes(sub)}
              />
              {sub}
            </label>
          ))}
        </div>
      </aside>

      {/* Right Side (Products) */}
      <main className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1="ALL" text2="COLLECTION" />
          <select
            onChange={(e) => setSortType(e.target.value)}
            value={sortType}
            className="border-2 border-gray-200 text-sm px-2"
          >
            <option value="relavent">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

     {/* Products Grid */}
{products.length === 0 ? (
  <div className="flex justify-center items-center py-20">
    <div className="w-10 h-10 border-4 border-gray-300 border-t-black rounded-full animate-spin"></div>
  </div>
) : (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
    {filteredProducts.map((item) => (
      <ProductItem
        key={item._id}
        id={item._id}
        image={item.image}
        name={item.name}
        price={item.price}
      />
    ))}
  </div>
)}
      </main>
    </div>
  );
};

export default Collection;
