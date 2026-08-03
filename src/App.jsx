import { useEffect, useState } from "react";
import "./App.css";

const LIMIT = 12;

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    const skip = (page - 1) * LIMIT;

    let url = `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`;

    if (search.trim() !== "") {
      url = `https://dummyjson.com/products/search?q=${search}`;
    }

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products.");
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data.products);
      })
      .catch(() => {
        setError("Something went wrong. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [page, search]);

  return (
    <div className="container">
      <h1>Product Explorer</h1>

      <input
        type="text"
        placeholder="Search products..."
        className="search"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      {loading && <h2>Loading...</h2>}

      {error && <h2>{error}</h2>}

      {!loading && !error && (
        <>
          <div className="products-grid">
            {products.map((product) => (
              <div className="card" key={product.id}>
                <img
                  src={product.thumbnail}
                  alt={product.title}
                />

                <h3>{product.title}</h3>

                <p className="price">${product.price}</p>

                <p>⭐ {product.rating}</p>
              </div>
            ))}
          </div>

          {search === "" && (
            <div className="pagination">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
              >
                Previous
              </button>

              <span>Page {page}</span>

              <button
                onClick={() => setPage(page + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;