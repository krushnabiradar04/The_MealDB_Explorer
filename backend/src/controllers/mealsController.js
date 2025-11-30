const {
  searchMeals,
  getMealById,
  getCategories,
  getMealsByCategory,
  randomMeal,
} = require("../services/mealsService");

// -----------------------------
//  Controller: Search Meals
// -----------------------------
async function searchMealsController(req, res) {
  try {
    const { name } = req.query;

    if (!name) {
      return res.status(400).json({ error: "Query parameter 'name' is required" });
    }

    const meals = await searchMeals(name);
    return res.json({ count: meals.length, meals });
  } catch (err) {
    console.error("SearchMeals Error:", err.message);
    return res.status(500).json({ error: "Failed to search meals" });
  }
}

// -----------------------------
//  Controller: Get Meal by ID
// -----------------------------
async function getMealByIdController(req, res) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: "Meal ID is required" });
    }

    const meal = await getMealById(id);

    if (!meal) {
      return res.status(404).json({ error: "Meal not found" });
    }

    return res.json(meal);
  } catch (err) {
    console.error("GetMealById Error:", err.message);
    return res.status(500).json({ error: "Failed to fetch meal details" });
  }
}

// -----------------------------
//  Controller: Get Categories
// -----------------------------
async function getCategoriesController(req, res) {
  try {
    const categories = await getCategories();
    return res.json({ count: categories.length, categories });
  } catch (err) {
    console.error("GetCategories Error:", err.message);
    return res.status(500).json({ error: "Failed to fetch categories" });
  }
}

// -----------------------------
//  Controller: Get Meals by Category
// -----------------------------
async function getMealsByCategoryController(req, res) {
  try {
    const { category } = req.params;

    if (!category) {
      return res.status(400).json({ error: "Category name is required" });
    }

    const meals = await getMealsByCategory(category);

    return res.json({ count: meals.length, category, meals });
  } catch (err) {
    console.error("GetMealsByCategory Error:", err.message);
    return res.status(500).json({ error: "Failed to fetch meals for category" });
  }
}

// -----------------------------
//  Controller: Get Random Meal
// -----------------------------
async function getRandomMealController(req, res) {
  try {
    const meal = await randomMeal();
    return res.json(meal);
  } catch (err) {
    console.error("RandomMeal Error:", err.message);
    return res.status(500).json({ error: "Failed to fetch random meal" });
  }
}

// -----------------------------
//  EXPORTS
// -----------------------------
module.exports = {
  searchMealsController,
  getMealByIdController,
  getCategoriesController,
  getMealsByCategoryController,
  getRandomMealController,
};
