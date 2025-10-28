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
      </div>
    </div>
  );
}
export default PersonajeCard;