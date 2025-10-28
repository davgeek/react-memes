import './App.css'
import Home from './pages/Home';

function App() {

  return (
    <div className="container">
      <h1>React Memes</h1>
      <div className="row">
        <div className="col">
          <Home />
        </div>
      </div>
    </div>
  );
}

export default App;
