import { useState } from 'react'
import './App.css'

import "bootstrap/dist/css/bootstrap.min.css";


function Encabezado() {
  return (
    <div className="text-center mb-4">
      <h1> AngusFy</h1>
      <h3>Bienvenido, Angus</h3>
      <h3>Aqui podras visualizar tus canciones favoritas</h3>
    </div>
  );
}


function BarraBusqueda({ alBuscar }) {
  const [texto, setTexto] = useState("");

  const manejarCambio = (e) => {
    setTexto(e.target.value);
    alBuscar(e.target.value);
  };

  return (
    <div className="mb-3 text-center">
      <input
        className="form-control w-50 d-inline"
        placeholder="Buscar canción o artista"
        value={texto}
        onChange={manejarCambio}
      />
    </div>
  );
}

function TarjetaCancion({ cancion, alReproducir }) {
  return (
    <div className="col-md-4 mb-3">
      <div className="card h-100 shadow-sm">
        <img
          src={cancion.imagen}
          className="card-img-top"
          alt={cancion.titulo}
        />
        <div className="card-body text-center">
          <h5>{cancion.titulo}</h5>
          <p>{cancion.artista}</p>
          <p className="text-muted">{cancion.duracion}</p>
          <button
            className="btn btn-primary"
            onClick={() => alReproducir(cancion)}
          >
            Reproducir
          </button>
        </div>
      </div>
    </div>
  );
}




function App() {
  const [canciones] = useState([
    {
      titulo: "Ultimo dia en el Cielo",
      artista: "Rojuu",
      duracion: "3:30",
      imagen: "https://images.genius.com/775515d2fa5a18a3cc79c44ebd500214.1000x1000x1.jpg",
    },
    {
      titulo: "Un paseo mas",
      artista: "Rojuu",
      duracion: "3:50",
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLIgDW6a0QCfGMJiYyUZFc81e-PiCDKDiCyQ&s",
    },
    {
      titulo: "My Own Summer",
      artista: "Deftones",
      duracion: "2:15",
      imagen: "https://http2.mlstatic.com/D_NQ_NP_714372-MLU77662985827_072024-O.webp",
    },
    {titulo: "Rosemary",
      artista: "Deftones",
      duracion: "3:15",
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxLvwZgnIpoUZBVP2nK7q1Q6jrVGJMXn_9AA&s",
    },
    {
      titulo: "Ohms",
      artista: "Deftones",
      duracion: "3:15",
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGJFCZEhXblONOtmO5olePLt4FMsiJsbCf6g&s",
    },
    {
      titulo: "Adrenaline",
      artista: "Deftones",
      duracion: "3:15",
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkAIv9BZnciT-LtiuFMcQaIrc6P6NQO9UBFw&s",
    },
  ]);





  const [filtro, setFiltro] = useState("");
  const [actual, setActual] = useState(null);

  


  function filtrarCanciones(lista, texto) {
    return lista.filter(
      (c) =>
        c.titulo.toLowerCase().includes(texto.toLowerCase()) ||
        c.artista.toLowerCase().includes(texto.toLowerCase())
    );
  }

  
  function reproducirCancion(cancion) {
    setActual(cancion);
  }



  return (
    <div className="container py-4">
      <Encabezado />

      <BarraBusqueda alBuscar={setFiltro} />

      {}
      {actual && (
        <div className="alert alert-primary text-center">
          Reproduciendo: <strong>{actual.titulo}</strong> de {actual.artista}
        
        
    













        
        </div>
      )}

      {}
      <div className="row">
        {filtrarCanciones(canciones, filtro).map((cancion, index) => (
          <TarjetaCancion
            key={index}
            cancion={cancion}
            alReproducir={reproducirCancion}
          />
        ))}
      </div>
    </div>
  );
}


export default App
