function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-label">Everything in one place</p>

        <h1>Welcome to A to Z Store</h1>

        <p>
          Shop electronics, clothing, home products and everyday essentials at
          affordable prices.
        </p>

        <a href="#products" className="hero-button">
          Shop Now
        </a>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1000&q=80"
          alt="Modern retail store"
        />
      </div>
    </section>
  );
}

export default Hero;