import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="status">
      <div className="status-icon">🧭</div>
      <p>This page does not exist.</p>
      <Link to="/" className="btn">Go to home</Link>
    </div>
  );
}
