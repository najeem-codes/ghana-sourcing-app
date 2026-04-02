/**
 * Navbar.jsx
 * Persistent top navigation bar rendered on every page.
 * Includes the GhanaSource logo, a quick-search form that navigates to /browse,
 * nav links for Browse / Suppliers / Calculator, and icon links for the Pipeline
 * and Saved pages with live badge counts pulled from context.
 */
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BookmarkIcon, PackageIcon, SearchIcon, TruckIcon, CalculatorIcon } from 'lucide-react';
import { useSaved } from '../context/SavedContext';
import { usePipeline } from '../context/PipelineContext';
import { useState } from 'react';
import './Navbar.css';

export default function Navbar() {
  const { saved } = useSaved();
  const { items } = usePipeline();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/browse?q=${encodeURIComponent(query.trim())}`);
      setQuery('');
    }
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo">
          <span className="navbar-logo-icon">🇬🇭</span>
          <span className="navbar-logo-text">
            Ghana<span className="navbar-logo-accent">Source</span>
          </span>
        </Link>

        <form className="navbar-search" onSubmit={handleSearch}>
          <SearchIcon size={16} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
          />
        </form>

        <div className="navbar-links">
          <NavLink to="/browse" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Browse
          </NavLink>
          <NavLink to="/suppliers" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            <TruckIcon size={15} />
            Suppliers
          </NavLink>
          <NavLink to="/calculator" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            <CalculatorIcon size={15} />
            Calculator
          </NavLink>
          <NavLink to="/pipeline" className={({ isActive }) => isActive ? 'nav-link nav-link-icon active' : 'nav-link nav-link-icon'}>
            <PackageIcon size={17} />
            {items.length > 0 && <span className="nav-badge">{items.length}</span>}
          </NavLink>
          <NavLink to="/saved" className={({ isActive }) => isActive ? 'nav-link nav-link-icon active' : 'nav-link nav-link-icon'}>
            <BookmarkIcon size={17} />
            {saved.length > 0 && <span className="nav-badge">{saved.length}</span>}
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
