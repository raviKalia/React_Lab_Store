import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductSection from "./components/ProductSection";
import ProductDetails from "./components/ProductDetails";
import StoreInfo from "./components/StoreInfo";
import Footer from "./components/Footer";
import products from "./data/products";
import "./App.css";

function App() {
  // Read the product ID from the browser URL.
  const searchParameters = new URLSearchParams(window.location.search);
  const productId = Number(searchParameters.get("product"));

  // Find the product matching the URL ID.
  const selectedProduct = products.find(function (product) {
    return product.id === productId;
  });

  // Show only the product-details page when a valid product ID exists.
  if (selectedProduct) {
    return <ProductDetails product={selectedProduct} />;
  }

  // Show the normal homepage.
  return (
    <>
      <Header />

      <main>
        <Hero />
        <ProductSection />
        <StoreInfo />
      </main>

      <Footer />
    </>
  );
}

export default App;