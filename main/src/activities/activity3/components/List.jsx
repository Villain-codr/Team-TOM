import { useState } from "react";
import Card from "./Card";

function List({ items }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = items.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <>
      <div className="catalog-controls">
        <div className="results-count">
          {filteredItems.length}{" "}
          {filteredItems.length === 1 ? "product" : "products"} found
        </div>
        <input
          type="text"
          placeholder="Search products..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="list-grid">
        {filteredItems.length === 0 ? (
          <div className="no-results">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <p>No products found</p>
          </div>
        ) : (
          filteredItems.map((item) => <Card key={item.id} item={item} />)
        )}
      </div>
    </>
  );
}

export default List;
