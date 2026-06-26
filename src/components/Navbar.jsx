import { FaSearch, FaShoppingCart, FaUserCircle } from "react-icons/fa";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-container">

        <div className="logo">
          <span>SHOP</span>
        </div>

        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="What are you looking for?"
          />
        </div>

        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#">Categories</a>
          <a href="#">Deals</a>
          <a href="#">Contact</a>
        </nav>

        <div className="nav-icons">
          <FaUserCircle />
          <FaShoppingCart />
        </div>

      </div>
    </header>
  );
}

export default Navbar;