import { useContext, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import AOS from "aos";
import "aos/dist/aos.css";
import "../App.css";
import { FaShoppingBag } from "react-icons/fa";

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  if (cart.length === 0) {
    return (
      <div className="empty-cart text-center mt-5">
        <h3>Your Cart is Empty 🛒</h3>
      </div>
    );
  }

  return (
    <div className="container mt-5 cart-section">
      <h2 className="text-center mb-4 fw-bold">
        <FaShoppingBag className="me-2" />
        Shopping Cart
      </h2>

      <div className="row">
        {cart.map((item) => (
          <div className="col-md-6 mb-4" key={item.id} data-aos="fade-up">
            <div className="card shadow-lg border-0 cart-card">
              <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="fw-bold">{item.name}</h5>
                  <p className="text-muted mb-1">₹{item.price}</p>
                </div>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Section */}
      <div className="cart-summary shadow p-4 mt-4 text-center">
        <h5>Total Items: {cart.length}</h5>
        <h4 className="text-success fw-bold">Total Price: ₹{totalPrice}</h4>
      </div>
    </div>
  );
};

export default Cart;
