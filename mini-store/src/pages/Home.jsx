import bgVideo from "../assets/V1.mp4";
import "../App.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="video-container">
      <video autoPlay loop muted className="bg-video">
        <source src={bgVideo} type="video/mp4" />
      </video>

      <div className="content">
        <h1 className="display-3 fw-bold text-white">
          Welcome to Mini Store 🛒
        </h1>
        <p className="lead text-light mt-3">
          Discover the best products at affordable prices.
        </p>
        <button
          className="btn btn-primary mt-3 px-4 py-2"
          onClick={() => navigate("/products")}
        >
          Shop Now
        </button>
      </div>
    </div>
  );
};
export default Home;
