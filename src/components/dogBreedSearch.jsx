import { useState, useEffect } from 'react';

const DogBreedSearch = () => {
  const [dogs, setDogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDogs = async () => {
      try {
        setLoading(true);
        // Creamos un arreglo de 10 promesas para cumplir con la rúbrica
        const promises = Array.from({ length: 10 }, () => 
          fetch('https://dog.ceo/api/breeds/image/random').then(res => res.json())
        );

        // Esperamos a que las 10 peticiones finalicen antes de mostrar nada
        const results = await Promise.all(promises);
        console.log("Datos recibidos de la API:", results);
        const images = results.map(data => data.message);
        
        setDogs(images);
      } catch (error) {
        console.error("Error cargando perros:", error);
      } finally {
        setLoading(false); // Removemos el loader al recibir la información
      }
    };

    fetchDogs();
  }, []);

  return (
    <div>
      <h2>Segunda Actividad: Dog API</h2>
      {loading ? (
        <img src="https://i.gifer.com/ZKZg.gif" className="loader" alt="Cargando..." />
      ) : (
        <div className="dog-grid">
          {dogs.map((url, index) => (
            <img key={index} src={url} alt="Perro aleatorio" className="dog-img" />
          ))}
        </div>
      )}
    </div>
  );
};

export default DogBreedSearch;