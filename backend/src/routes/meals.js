const express = require("express");
const router = express.Router();

const {
  searchMealsController,
  getMealByIdController,
  getCategoriesController,
  getMealsByCategoryController,
  getRandomMealController,
} = require("../controllers/mealsController");

// ------------------------------
//    ROUTES
// ------------------------------

// Search meals by name
// GET /api/meals/search?name=chicken
router.get("/search", searchMealsController);

// Get meal by ID
// GET /api/meals/:id
router.get("/:id", getMealByIdController);

// Get list of categories
// GET /api/meals/category/list
router.get("/category/list", getCategoriesController);

// Get meals by category name
// GET /api/meals/category/:category
router.get("/category/:category", getMealsByCategoryController);

// Get a random meal
// GET /api/meals/random
router.get("/random", getRandomMealController);

module.exports = router;
