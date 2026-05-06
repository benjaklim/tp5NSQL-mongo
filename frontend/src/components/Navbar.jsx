import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-links">
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? "nav-link active home" : "nav-link"}
        >
          Todos
        </NavLink>
        <NavLink 
          to="/marvel" 
          className={({ isActive }) => isActive ? "nav-link active marvel" : "nav-link"}
        >
          Marvel
        </NavLink>
        <NavLink 
          to="/dc" 
          className={({ isActive }) => isActive ? "nav-link active dc" : "nav-link"}
        >
          DC
        </NavLink>
        <NavLink 
          to="/panel" 
          className={({ isActive }) => isActive ? "nav-link active home" : "nav-link"}
        >
          Panel
        </NavLink>
      </div>
    </nav>
  );
}