import { useEffect, useState } from "react";
import useDebounce from "../hooks/useDebounce";
import { fetchProducts } from "../services/api";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";

function Home() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    const loadProducts = async () => {
      const res = await fetchProducts(debouncedSearch);
      setProducts(res.data);
    };

    loadProducts();
  }, [debouncedSearch]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Product Search (MERN)</h2>

      <SearchBar search={search} setSearch={setSearch} />

      <ProductList products={products} />
    </div>
  );
}

export default Home;