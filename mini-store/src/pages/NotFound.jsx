import { Link } from "react-router-dom";
import { FaExclamationTriangle } from "react-icons/fa";
import "../App.css";

const NotFound = () => {
  return (
    <div className="notfound-container text-center">
      <div className="notfound-box shadow-lg">
        <FaExclamationTriangle size={60} className="text-warning mb-3" />

        <h1 className="display-4 fw-bold">404</h1>
        <h4 className="mb-3">Oops! Page Not Found</h4>

        <p className="text-muted">
          The page you are looking for doesn't exist.
        </p>

        <Link to="/" className="btn btn-dark mt-3 px-4">
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
