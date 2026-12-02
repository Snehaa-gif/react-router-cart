import { useEffect, useState } from "react";
import ProductList from "../components/ProductList";

const API_URL = "https://fakestoreapi.com/products";

/**
 * ProductsPage fetches all products from the Fake Store API and shows them.
 */
function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        const response = await fetch(API_URL, { signal: controller.signal });
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
        setProducts(await response.json());
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchProducts();
    return () => controller.abort(); // cancel the request if the user leaves the page
  }, []);

  return (
    <>
      <section className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Products</h1>
        <p className="mt-2 text-slate-500">Add what you like to your cart. Every order gets 10% off.</p>
      </section>
      <ProductList products={products} loading={loading} error={error} />
    </>
  );
}

export default ProductsPage;
