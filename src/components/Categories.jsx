const categories = [
  {
    name: "Electronics",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300",
  },
  {
    name: "Fashion",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=300",
  },
  {
    name: "Beauty",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300",
  },
  {
    name: "Home",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300",
  },
  {
    name: "Sports",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=300",
  },
  {
    name: "Groceries",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=300",
  },
];

function Categories() {
  return (
    <section className="categories">
      <div className="container">
        <h2 className="title">Shop by Category</h2>

        <div className="category-grid">
          {categories.map((item, index) => (
            <div className="category-card" key={index}>
              <img src={item.image} alt={item.name} />
              <h4>{item.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;