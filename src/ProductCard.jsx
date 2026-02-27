import React from "react";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img 
        src={product.thumbnail} 
        alt={product.title} 
        className="product-image"
      />

      <h3>{product.title}</h3>

      <p className="description">
        {product.description}
      </p>

      <p className="price">
        Price: ${product.price}
      </p>
    </div>
  );
}

export default ProductCard;