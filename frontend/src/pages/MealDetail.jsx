import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMealById } from "../api/mealsApi";
import "./MealDetail.css";

export default function MealDetail() {
  const { id } = useParams();

  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMeal();
  }, [id]);

  const loadMeal = async () => {
    try {
      const data = await getMealById(id);
      setMeal(data);
    } catch (error) {
      console.error("Error loading meal:", error);
    }
    setLoading(false);
  };

  if (loading) return <p className="loading">Loading...</p>;
  if (!meal) return <p className="loading">Meal not found.</p>;

  return (
    <div className="meal-detail-container">
      <h1 className="meal-title">{meal.name}</h1>

      {/* Image */}
      <img
        className="meal-detail-img"
        src={meal.thumbnail}
        alt={meal.name}
      />

      {/* Small Info */}
      <div className="meal-info">
        {meal.category && <p><strong>Category:</strong> {meal.category}</p>}
        {meal.area && <p><strong>Area:</strong> {meal.area}</p>}
      </div>

      {/* Ingredients */}
      <h2 className="section-title">Ingredients</h2>
      <ul className="ingredients-list">
        {meal.ingredients.map((ing, index) => (
          <li key={index}>
            {ing.ingredient} — <span className="measure">{ing.measure}</span>
          </li>
        ))}
      </ul>

      {/* Instructions */}
      <h2 className="section-title">Instructions</h2>
      <p className="instructions">{meal.instructions}</p>

      {/* YouTube Video */}
      {meal.youtube && (
        <>
          <h2 className="section-title">Video Tutorial</h2>
          <div className="video-wrapper">
            <iframe
              width="100%"
              height="315"
              src={`https://www.youtube.com/embed/${meal.youtube.split("v=")[1]}`}
              title="YouTube video"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>
        </>
      )}
    </div>
  );
}
