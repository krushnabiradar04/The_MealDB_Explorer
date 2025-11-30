import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/meals",
});

export const searchMeals = async (query) => {
  const res = await API.get(`/search?name=${query}`);
  return res.data.meals;
};

export const getRandomMeal = async () => {
  const res = await API.get(`/random`);
  return res.data;
};

export const getCategories = async () => {
  const res = await API.get(`/category/list`);
  return res.data.categories;
};

export const getMealsByCategory = async (category) => {
  const res = await API.get(`/category/${category}`);
  return res.data.meals;
};

export const getMealById = async (id) => {
  const res = await API.get(`/${id}`);
  return res.data;
};
