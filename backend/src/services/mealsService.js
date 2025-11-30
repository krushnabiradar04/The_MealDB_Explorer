const axios = require("axios");
const cache = require("../utils/cache");

// TheMealDB base URL with test key 1
const BASE_URL = "https://www.themealdb.com/api/json/v1/1/";

// -------------------------------
// Helper: GET request with caching
// -------------------------------
async function fetchWithCache(key, url) {
  const cachedData = cache.get(key);
  if (cachedData) return cachedData;

  try {
    const res = await axios.get(url);
    cache.set(key, res.data); // Save to cache
    return res.data;
  } catch (err) {
    console.error("API Error:", err.message);
    throw new Error("Failed to fetch data from MealDB API");
  }
}

// -------------------------------
// Helper: Convert meal object into clean JSON
// -------------------------------
function normalizeMeal(meal) {
  if (!meal) return null;

  // Extract ingredients and measures
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];

    if (ingredient && ingredient.trim() !== "") {
      ingredients.push({
        ingredient,
        measure: measure || "",
      });
    }
  }

  return {
    id: meal.idMeal,
    name: meal.strMeal,
    category: meal.strCategory,
    area: meal.strArea,
    thumbnail: meal.strMealThumb,
    instructions: meal.strInstructions,
    tags: meal.strTags ? meal.strTags.split(",") : [],
    youtube: meal.strYoutube,
    ingredients, // parsed
  };
}

// -------------------------------
// SERVICE METHODS
// -------------------------------

// 1. Search Meals by Name
async function searchMeals(name) {
  if (!name) throw new Error("Search query cannot be empty");

  const url = `${BASE_URL}search.php?s=${encodeURIComponent(name)}`;
  const key = `search:${name}`;

  const data = await fetchWithCache(key, url);
  return (data.meals || []).map(normalizeMeal);
}

// 2. Get Meal by ID
async function getMealById(id) {
  if (!id) throw new Error("Meal ID is required");

  const url = `${BASE_URL}lookup.php?i=${id}`;
  const key = `meal:${id}`;

  const data = await fetchWithCache(key, url);
  return normalizeMeal(data.meals ? data.meals[0] : null);
}

// 3. Get All Categories
async function getCategories() {
  const url = `${BASE_URL}categories.php`;
  const key = `categories`;

  const data = await fetchWithCache(key, url);

  return (data.categories || []).map(cat => ({
    id: cat.idCategory,
    name: cat.strCategory,
    thumbnail: cat.strCategoryThumb,
    description: cat.strCategoryDescription,
  }));
}

// 4. Get Meals by Category
async function getMealsByCategory(category) {
  if (!category) throw new Error("Category is required");

  const url = `${BASE_URL}filter.php?c=${encodeURIComponent(category)}`;
  const key = `category:${category}`;

  const data = await fetchWithCache(key, url);

  // This endpoint returns limited data — normalize partially
  return (data.meals || []).map(meal => ({
    id: meal.idMeal,
    name: meal.strMeal,
    thumbnail: meal.strMealThumb,
  }));
}

// 5. Get Random Meal
async function randomMeal() {
  const url = `${BASE_URL}random.php`;
  const key = `randomMeal`;

  // Do NOT cache random meal → always new
  const data = await fetchWithCache(key, url);
  cache.del(key); // ensure no cache reuse

  return normalizeMeal(data.meals ? data.meals[0] : null);
}

// ----------------------------------
// EXPORTS
// ----------------------------------
module.exports = {
  searchMeals,
  getMealById,
  getCategories,
  getMealsByCategory,
  randomMeal,
};
