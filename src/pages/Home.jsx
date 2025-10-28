import { useState, useEffect } from "react";
import PersonajeCard from "../components/PersonajeCard.jsx";
import { personajesService, handleApiError } from "../services/api.js";

function Home() {
  const [personajes, setPersonajes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPersonajes = async () => {
      try {
        setLoading(true);
        const data = await personajesService.getAll();
        setPersonajes(data);
        setError(null);
      } catch (err) {
        setError(handleApiError(err));
        setPersonajes([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPersonajes();
  }, []);

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="h2 text-dark mb-3">
          Personajes de Brainrot
        </h1>
        <p className="text-muted">
          Los personajes más populares de internet
        </p>
      </div>
        
      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border mb-3"></div>
          <p className="text-muted">Cargando...</p>
        </div>
      )}
      
      {error && (
        <div className="alert alert-danger text-center">
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="btn btn-danger btn-sm">
            Reintentar
          </button>
        </div>
      )}
      
      <div className="row g-4">
        {personajes.map(p => (
          <div key={p.id} className="col-md-6 col-lg-4">
            <PersonajeCard personaje={p} />
          </div>
        ))}
      </div>
      
      {!loading && !error && personajes.length === 0 && (
        <div className="text-center py-5">
          <p className="text-muted">No se encontraron personajes.</p>
        </div>
      )}
    </div>
  );
}

export default Home;