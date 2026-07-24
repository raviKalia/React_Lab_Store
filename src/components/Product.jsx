function Product(props) {
  const product = props.product;

  function openProductDetails() {
    const productUrl = `${window.location.origin}/?product=${product.id}`;

    window.open(productUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <article className="product-card">
      <div className="product-image-container">
        <img
          className="product-image"
          src={product.image}
          alt={product.name}
        />

        <span className="product-card-category">
          {product.category}
        </span>
      </div>

      <div className="product-content">
        <h3>{product.name}</h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-bottom">
          <span className="product-price">
            ${product.price.toFixed(2)}
          </span>

          <button type="button" onClick={openProductDetails}>
            View Product
          </button>
        </div>
      </div>
    </article>
  );
}

export default Product;