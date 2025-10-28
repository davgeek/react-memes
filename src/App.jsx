import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import './App.css';
import Navbar from './components/Navbar.jsx';
import PersonajeDetalle from './pages/PersonajeDetalle.jsx';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="min-vh-100">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/personaje/:id" element={<PersonajeDetalle />} />
        </Routes>
      </div>
    </Router>
  );
}
export default App;