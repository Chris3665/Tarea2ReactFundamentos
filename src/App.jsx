import { useState } from 'react';
import DogBreedSearch from './components/DogBreedSearch';

function App() {
  // Estado inicial en color neutro (gris)
  const [color, setColor] = useState('#ffffff');

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Tarea #2 - React Fundamentos</h1>
      <hr />

      {/* Primera Actividad */}
      <section>
        <h2>Primera Actividad: Caja de Colores</h2>
        <div className="color-box" style={{ backgroundColor: color }}></div>
        <div className="button-container">
          <button onClick={() => setColor('red')}>Rojo</button>
          <button onClick={() => setColor('blue')}>Azul</button>
          <button onClick={() => setColor('green')}>Verde</button>
          <button onClick={() => setColor('#ffffff')}>Reset</button> 
        </div>
      </section>

      <hr />

      {/* Segunda Actividad */}
      <DogBreedSearch />
    </div>
  );
}

export default App;