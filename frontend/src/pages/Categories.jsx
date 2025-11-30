import { useEffect, useState } from "react";
import { getCategories, getMealsByCategory } from "../api/mealsApi";
import MealCard from "../components/MealCard";
import "./Categories.css";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState("");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data || []);
    } catch (err) {
      console.error("Error loading categories:", err);
    }
  };

  const handleCategoryClick = async (cat) => {
    setSelectedCat(cat);
    setLoading(true);

    try {
      const data = await getMealsByCategory(cat);
      setMeals(data || []);
    } catch (err) {
      console.error("Error loading category meals:", err);
      setMeals([]);
    }

    setLoading(false);
  };

  return (
    <div className="categories-container">
      <h1 className="page-title">Meal Categories</h1>

      {/* Category List */}
      <div className="categories-list">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`category-btn ${selectedCat === cat.name ? "active" : ""}`}
            onClick={() => handleCategoryClick(cat.name)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Selected Category Title */}
      {selectedCat && (
        <h2 className="category-title">Meals in "{selectedCat}"</h2>
      )}

      {loading && <p className="loading">Loading meals...</p>}

      {/* Meals Grid */}
      <div className="meal-grid">
        {meals.map((meal) => (
          <MealCard key={meal.id} meal={meal} />
        ))}
      </div>
    </div>
  );
}
