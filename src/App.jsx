import "./App.css";
import { products } from "./ProductList.jsx";
import ProductList from "./ProductList.jsx";

function App() {
  return <ProductList array={products} />;
}

export default App;
