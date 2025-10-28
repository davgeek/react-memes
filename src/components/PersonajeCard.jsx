import { Link } from 'react-router-dom';

function PersonajeCard({ personaje }) {
  return (
    <div className="card h-100">
      <img 
        src={personaje.imagen} 
        alt={personaje.nombre} 
        className="card-img-top"
        style={{height: '200px', objectFit: 'cover'}}
      />
      
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-dark">
          {personaje.nombre}
        </h5>
        
        <p className="card-text text-muted small flex-grow-1">
          {personaje.descripcion}
        </p>
        
        <div className="mb-3">
          <span className="badge bg-secondary">
            {personaje.origen}
          </span>
        </div>

        <Link 
          to={`/personaje/${personaje.id}`}
          className="btn btn-primary btn-sm mt-auto"
        >
          Ver detalles
        </Link>
      </div>
    </div>
  );
}
export default PersonajeCard;