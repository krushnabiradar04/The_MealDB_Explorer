import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import MealDetail from "./pages/MealDetail";
import "./App.css";

export default function App() {
  return (
    <Router>
      <Navbar />

      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/meal/:id" element={<MealDetail />} />
        </Routes>
      </div>
    </Router>
  );
}
