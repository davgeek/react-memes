import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar navbar-light">
      <div className="container">
        <Link to="/" className="navbar-brand h3 mb-0 text-dark">
          BrainrotPedia
        </Link>
        
        <div className="d-flex gap-3">
          <Link 
            to="/" 
            className={location.pathname === '/' ? 'nav-link active-link' : 'nav-link text-dark'}
          >
            Inicio
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;