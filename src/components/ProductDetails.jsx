function ProductDetails(props) {
  const product = props.product;

  function closeProductTab() {
    window.close();
  }

  function goToHomePage() {
    window.location.href = window.location.origin;
  }

  function addToCart() {
    alert(`${product.name} was added to your cart.`);
  }

  return (
    <div className="details-page">
      <header className="details-header">
        <div className="details-header-container">
          <button
            type="button"
            className="details-logo"
            onClick={goToHomePage}
          >
            A to Z Store
          </button>

          <button
            type="button"
            className="details-home-button"
            onClick={goToHomePage}
          >
            Back to Store
          </button>
        </div>
      </header>

      <main className="details-main">
        <section className="product-details">
          <div className="product-details-gallery">
            <span className="details-category">
              {product.category}
            </span>

            <img
              className="details-main-image"
              src={product.image}
              alt={product.name}
            />

            <div className="image-information">
              <span>High-quality product</span>
              <span>Available now</span>
              <span>Easy returns</span>
            </div>
          </div>

          <div className="product-details-content">
            <p className="details-small-heading">
              Featured product
            </p>

            <h1>{product.name}</h1>

            <div className="product-rating">
              <span className="rating-stars">
                ★★★★★
              </span>

              <span>4.8 customer rating</span>
            </div>

            <p className="details-price">
              ${product.price.toFixed(2)}
            </p>

            <p className="stock-message">
              In stock and ready for purchase
            </p>

            <p className="details-description">
              {product.fullDescription}
            </p>

            <div className="details-divider"></div>

            <h2>Product features</h2>

            <ul className="details-feature-list">
              {product.features.map(function (feature, index) {
                return (
                  <li key={index}>
                    <span>✓</span>
                    {feature}
                  </li>
                );
              })}
            </ul>

            <div className="quantity-section">
              <label htmlFor="quantity">Quantity</label>

              <select id="quantity" defaultValue="1">
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
              </select>
            </div>

            <div className="details-buttons">
              <button
                type="button"
                className="add-cart-button"
                onClick={addToCart}
              >
                Add to Cart
              </button>

              <button
                type="button"
                className="continue-shopping-button"
                onClick={goToHomePage}
              >
                Continue Shopping
              </button>
            </div>

            <div className="purchase-benefits">
              <div>
                <strong>Free delivery</strong>
                <span>On qualifying orders</span>
              </div>

              <div>
                <strong>Secure payment</strong>
                <span>Your information is protected</span>
              </div>

              <div>
                <strong>Easy returns</strong>
                <span>Return within 30 days</span>
              </div>
            </div>
          </div>
        </section>

        <section className="product-extra-info">
          <article>
            <span>01</span>
            <h2>Quality Checked</h2>
            <p>
              Every item is selected to provide useful quality and value.
            </p>
          </article>

          <article>
            <span>02</span>
            <h2>Customer Support</h2>
            <p>
              Our team is available to answer questions about your order.
            </p>
          </article>

          <article>
            <span>03</span>
            <h2>Simple Returns</h2>
            <p>
              Products can be returned according to our store return policy.
            </p>
          </article>
        </section>

        <button
          type="button"
          className="close-tab-button"
          onClick={closeProductTab}
        >
          Close This Tab
        </button>
      </main>

      <footer className="details-footer">
        <p>&copy; 2026 A to Z Store. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default ProductDetails;