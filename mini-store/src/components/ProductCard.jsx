import { useContext, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import "../App.css";
import AOS from "aos";
import "aos/dist/aos.css";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="col-md-3 mb-4" data-aos="fade-up">
      <div
        className="card product-card shadow-lg border-0"
        style={{ height: "500px" }}
      >
        <img
          src={product.image}
          className="card-img-top"
          alt={product.name}
          style={{ height: "250px", objectFit: "cover" }}
        />

        <div
          className="card-body text-center d-flex flex-column justify-content-between"
          style={{ height: "230px" }}
        >
          <div>
            <h5 className="fw-bold">{product.name}</h5>
            <p className="text-muted small">{product.description}</p>
          </div>

          <div>
            <h6 className="text-success fw-bold">₹{product.price}</h6>
            <button
              className="btn btn-dark w-100 mt-2"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
