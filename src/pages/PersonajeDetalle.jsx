import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { personajesService, handleApiError } from '../services/api.js';

function PersonajeDetalle() {
  const { id } = useParams();
  const [personaje, setPersonaje] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPersonaje = async () => {
      try {
        setLoading(true);
        const data = await personajesService.getById(id);
        setPersonaje(data);
        setError(null);
      } catch (err) {
        setError(handleApiError(err));
        setPersonaje(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPersonaje();
  }, [id]);

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="spinner-border mb-3" role="status" style={{width: '3rem', height: '3rem'}}>
            <span className="visually-hidden">Cargando...</span>
          </div>
          <p className="text-muted">Cargando personaje...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-red-900/50 border border-red-700 rounded-lg p-6 max-w-md mx-auto">
            <h1 className="text-2xl font-bold text-white mb-4">Error al cargar</h1>
            <p className="text-red-300 mb-4">{error}</p>
            <div className="space-x-4">
              <button 
                onClick={() => window.location.reload()} 
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
              >
                Reintentar
              </button>
              <Link 
                to="/" 
                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg inline-block"
              >
                Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!personaje) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <h1 className="h3 text-dark mb-4">Personaje no encontrado</h1>
          <Link to="/" className="btn btn-primary">
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="card">
        <div className="row g-0">
          <div className="col-md-6">
            <img 
              src={personaje.imagen} 
              alt={personaje.nombre}
              className="img-fluid w-100 h-100"
              style={{objectFit: 'cover', minHeight: '400px'}}
            />
          </div>
          <div className="col-md-6">
            <div className="card-body">
              <h1 className="h3 text-dark mb-4">
                {personaje.nombre}
              </h1>
              
              <p className="text-muted mb-4">
                {personaje.descripcion}
              </p>
              
              <div className="mb-3">
                <strong className="text-dark">Origen:</strong>
                <p className="text-muted mb-0">{personaje.origen}</p>
              </div>
              
              <div className="mb-4">
                <strong className="text-dark">Popularidad:</strong>
                <p className="text-muted mb-0">{personaje.popularidad}</p>
              </div>
              
              {personaje.memes && personaje.memes.length > 0 && (
                <div>
                  <h5 className="text-dark mb-3">Memes populares:</h5>
                  <div className="d-flex flex-wrap gap-2">
                    {personaje.memes.map((meme, index) => (
                      <span 
                        key={index}
                        className="badge bg-primary"
                      >
                        {meme}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <div className="text-center mt-4">
        <Link to="/" className="btn btn-primary">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}

export default PersonajeDetalle;