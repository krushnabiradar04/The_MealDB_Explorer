import { useState } from "react";
import { searchMeals, getRandomMeal } from "../api/mealsApi";
import MealCard from "../components/MealCard";
import "./Home.css";

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [randomMeal, setRandomMeal] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setRandomMeal(null); // Clear random meal section

    try {
      const data = await searchMeals(query);
      setResults(data || []);
    } catch (err) {
      console.error("Search error:", err);
      setResults([]);
    }

    setLoading(false);
  };

  const handleRandom = async () => {
    setLoading(true);
    setResults([]); // clear search results

    try {
      const meal = await getRandomMeal();
      setRandomMeal(meal);
    } catch (err) {
      console.error("Random meal error:", err);
      setRandomMeal(null);
    }

    setLoading(false);
  };

  return (
    <div className="home-container">
      <h1 className="home-title">TheMealDB Explorer</h1>

      {/* Search Section */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Search meals (e.g. chicken)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
        />
        <button className="search-btn" onClick={handleSearch}>
          Search
        </button>
      </div>

      {/* Random Meal Button */}
      <button className="random-btn" onClick={handleRandom}>
        I'm Feeling Hungry 🍽️
      </button>

      {loading && <p className="loading">Loading...</p>}

      {/* Search Results */}
      {results.length > 0 && (
        <>
          <h2 className="section-title">Search Results</h2>
          <div className="meal-grid">
            {results.map((meal) => (
              <MealCard key={meal.id} meal={meal} />
            ))}
          </div>
        </>
      )}

      {/* Random Meal Section */}
      {randomMeal && (
        <>
          <h2 className="section-title">Random Meal</h2>
          <div className="meal-grid">
            <MealCard meal={randomMeal} />
          </div>
        </>
      )}
    </div>
  );
}
