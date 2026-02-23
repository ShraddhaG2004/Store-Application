import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../App.css";

const Navbar = () => {
  const { cart } = useContext(CartContext);

  return (
    <nav className="navbar custom-navbar navbar-expand-lg px-4">
      <div className="container-fluid">
        <NavLink className="navbar-brand brand-text" to="/">
          🛒 MiniStore
        </NavLink>

        <div className="ms-auto nav-links">
          <NavLink className="nav-item" to="/">
            Home
          </NavLink>
          <NavLink className="nav-item" to="/products">
            Products
          </NavLink>
          <NavLink className="nav-item cart-link" to="/cart">
            Cart
            <span className="cart-badge">{cart.length}</span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
