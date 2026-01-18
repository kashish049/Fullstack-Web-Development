import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import "./Home.css";

function Home({ searchQuery }) {
  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="home">
      <h2>Products</h2>

      <div className="product-grid">
        {filteredProducts.length === 0 && (
          <p>No products found</p>
        )}

        {filteredProducts.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default Home;
