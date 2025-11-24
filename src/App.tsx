import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Prouduct from "./pages/Prouduct";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Layout from "./components/Layout";

const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Prouduct />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
      </Route>
    </Routes>
  );
};

export default App;
