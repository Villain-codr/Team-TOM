function Card({ item }) {
  return (
    <div className="product-card">
      <h3 className="product-name">{item.name}</h3>

      <div className="product-detail">
        <span className="product-label">Brand</span>
        <span className="product-value">{item.brand}</span>
      </div>

      <div className="product-detail">
        <span className="product-label">Category</span>
        <span className="product-value">{item.category}</span>
      </div>

      <div className="product-divider"></div>

      <div className="product-footer">
        <div className="product-price">
          <span>$</span>
          {item.price}
        </div>
        <span
          className={`stock-badge ${item.inStock ? "in-stock" : "out-of-stock"}`}
        >
          {item.inStock ? "In Stock" : "Out of Stock"}
        </span>
      </div>
    </div>
  );
}

export default Card;
