function StoreInfo() {
  return (
    <section className="store-info" id="about">
      <div className="store-info-image">
        <img
          src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1000&q=80"
          alt="Products displayed on store shelves"
        />
      </div>

      <div className="store-info-content">
        <p className="section-label">Why shop with us?</p>

        <h2>Products from A to Z</h2>

        <p>
          A to Z Store makes everyday shopping simple. We provide useful
          products, reasonable prices and friendly service in one convenient
          place.
        </p>

        <div className="benefits">
          <div className="benefit">
            <span>✓</span>

            <div>
              <h3>Quality Products</h3>
              <p>Carefully selected products for everyday use.</p>
            </div>
          </div>

          <div className="benefit">
            <span>✓</span>

            <div>
              <h3>Affordable Prices</h3>
              <p>Useful products available at reasonable prices.</p>
            </div>
          </div>

          <div className="benefit">
            <span>✓</span>

            <div>
              <h3>Friendly Service</h3>
              <p>Helpful service for a comfortable shopping experience.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StoreInfo;