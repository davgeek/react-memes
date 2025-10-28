import { useState, useEffect } from "react";
import PersonajeCard from "../components/PersonajeCard.jsx";

function Home() {

  const personajes = [
    {
      id: 1,
      nombre: 'Meme 1',
      descripcion: 'Este es un meme divertido.',
      origen: 'Internet',
      imagen: 'https://placehold.co/400'
    },
    {
      id: 2,
      nombre: 'Meme 2',
      descripcion: 'Otro meme muy gracioso.',
      origen: 'Redes Sociales',
      imagen: 'https://placehold.co/400'
    },
  ];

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
        
     
      <div className="row g-4">
        {personajes.map(p => (
          <div key={p.id} className="col-md-6 col-lg-4">
            <PersonajeCard personaje={p} />
          </div>
        ))}
      </div>

    </div>
  );
}

export default Home;