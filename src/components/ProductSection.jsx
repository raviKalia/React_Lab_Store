import Product from "./Product";
import products from "../data/products";

function ProductSection() {
  return (
    <section className="products-section" id="products">
      <div className="section-heading">
        <p>Popular Choices</p>

        <h2>Featured Products</h2>

        <span>
          Explore some of the most popular items available at A to Z Store.
        </span>
      </div>

      <div className="product-grid">
        {products.map(function (product) {
          return <Product key={product.id} product={product} />;
        })}
      </div>
    </section>
  );
}

export default ProductSection;