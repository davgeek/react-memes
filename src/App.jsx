import './App.css'
import PersonajeCard from './components/PersonajeCard';

function App() {
  const personaje = {
    id: 1,
    nombre: 'Meme 1',
    descripcion: 'Este es un meme divertido.',
    origen: 'Internet',
    imagen: 'https://placehold.co/400'
  };

  return (
    <div className="container">
      <h1>React Memes</h1>
      <PersonajeCard personaje={personaje} />
    </div>
  );
}

export default App;
