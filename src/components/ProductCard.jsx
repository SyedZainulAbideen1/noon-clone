function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>

      <p className="price">
        ${product.price}
        <span>${product.oldPrice}</span>
      </p>

      <button className="btn">Add to Cart</button>
    </div>
  );
}

export default ProductCard;