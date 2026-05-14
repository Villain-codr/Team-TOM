import List from "./components/List";
import heroImg from "./assets/Tom_LOGO.jpg";
import products from "./assets/data.json";
import "./activity3.css";

export default function Activity3() {
  return (
    <div className="activity3-wrapper">
      <div className="catalog-header">
        <h1>Product Catalog</h1>
        <p>Browse our collection of premium products</p>
      </div>
      <img src={heroImg} alt="Products Hero" className="catalog-hero" />
      <List items={products} />
    </div>
  );
}
