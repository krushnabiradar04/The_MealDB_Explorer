import { Link } from "react-router-dom";
import "./MealCard.css";

export default function MealCard({ meal }) {
  return (
    <div className="meal-card">
      <img src={meal.thumbnail} alt={meal.name} className="meal-img" />

      <h3 className="meal-name">{meal.name}</h3>

      <Link to={`/meal/${meal.id}`} className="meal-btn">
        View Details
      </Link>
    </div>
  );
}
