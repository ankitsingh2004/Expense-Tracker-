import { Link, useLocation } from "react-router-dom";
import "../styles/Navbar.css";
import { useEffect, useState } from "react";

function Navbar() {
  const location = useLocation();
  const [quote, setQuote] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // close mobile menu whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // close modal with Escape key
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setIsModalOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const fetchQuote = async () => {
    setLoading(true);
    setMenuOpen(false);
    try {
      const response = await fetch("https://quotes-api-self.vercel.app/quote");
      const data = await response.json();
      setQuote(data.quote);
    } catch (error) {
      console.log(error);
      setQuote("Could not load a quote right now. Please try again.");
    } finally {
      setLoading(false);
      setIsModalOpen(true);
    }
  };

  function handleReset() {
    if (window.confirm("This will delete all your transactions. Continue?")) {
      localStorage.clear();
      // full reload so every page re-reads the cleared storage
      window.location.href = "/";
    }
  }

  const isActive = (path) => (location.pathname === path ? "active" : "");

  return (
    <nav className="navbar">
      <div className="navbar-top">
        <h1 className="logo">💸 Expense Tracker</h1>
        <button
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <ul className={`nav-links ${menuOpen ? "show" : ""}`}>
        <li className={isActive("/")}>
          <Link to="/">📊 Dashboard</Link>
        </li>
        <li className={isActive("/transaction")}>
          <Link to="/transaction">📄 Transaction</Link>
        </li>
        <li className={isActive("/reports")}>
          <Link to="/reports">⏳ Reports</Link>
        </li>
        <li>
          <button className="quote-btn" onClick={fetchQuote} disabled={loading}>
            {loading ? "Loading..." : "💡 Get Quote"}
          </button>
        </li>
        <li>
          <button className="reset-btn" onClick={handleReset}>
            🔄 Reset
          </button>
        </li>
      </ul>

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">💡</div>
            <p>{quote}</p>
            <button className="close-btn" onClick={() => setIsModalOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
