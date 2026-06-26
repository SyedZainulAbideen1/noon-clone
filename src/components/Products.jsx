import ProductCard from "./ProductCard";

const products = [
  {
    name: "Wireless Headphones",
    price: 79,
    oldPrice: 99,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  },
  {
    name: "Smart Watch",
    price: 120,
    oldPrice: 150,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
  },
  {
    name: "Running Shoes",
    price: 65,
    oldPrice: 90,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
  },
  {
    name: "Gaming Mouse",
    price: 40,
    oldPrice: 55,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
  },
  {
    name: "Bluetooth Speaker",
    price: 55,
    oldPrice: 75,
    image:
      "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=500",
  },
  {
    name: "Backpack",
    price: 35,
    oldPrice: 49,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
  },
  {
    name: "Laptop",
    price: 899,
    oldPrice: 999,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
  },
  {
    name: "DSLR Camera",
    price: 650,
    oldPrice: 799,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
  },
];

function Products() {
  return (
    <section className="products">
      <div className="container">
        <h2 className="title">Featured Products</h2>

        <div className="products-grid">
          {products.map((item, index) => (
            <ProductCard key={index} product={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;