import React, { useState, useEffect } from 'react';
import './App.css';
import Row from './Row';
import requests from './requests';
import axios from './axios';

function App() {
  const [movie, setMovie] = useState([]);

  useEffect(() => {
    async function fetchData() {
      // Pedimos las películas originales de Netflix
      const request = await axios.get(requests.fetchNetflixOriginals);
      // Elegimos una al azar de la lista para el Banner
      setMovie(
        request.data.results[
          Math.floor(Math.random() * request.data.results.length - 1)
        ]
      );
      return request;
    }
    fetchData();
  }, []);

  // Función para recortar el texto de la descripción si es muy largo
  function truncate(str, n) {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  }

  return (
    <div className="app">
      <nav className="nav">
        <h1 className="logo">DEVFLIX</h1>
      </nav>

      {/* BANNER DINÁMICO */}
      <header className="banner"
        style={{
          backgroundSize: "cover",
          backgroundImage: `url("https://image.tmdb.org/t/p/original/${movie?.backdrop_path}")`,
          backgroundPosition: "center center",
        }}
      >
        <div className="banner__contents">
          <h1 className="banner__title">
            {movie?.title || movie?.name || movie?.original_name}
          </h1>
          <div className="banner__buttons">
            <button className="banner__button">Reproducir</button>
            <button className="banner__button">Mi Lista</button>
          </div>
          <h1 className="banner__description">
            {truncate(movie?.overview, 150)}
          </h1>
        </div>
        <div className="banner--fadeBottom" />
      </header>

      <Row title="TENDENCIAS" fetchUrl={requests.fetchTrending} />
      <Row title="ORIGINALES DE NETFLIX" fetchUrl={requests.fetchNetflixOriginals} />
      <Row title="LAS MEJOR VALORADAS" fetchUrl={requests.fetchTopRated} />
      <Row title="ACCIÓN" fetchUrl={requests.fetchActionMovies} />
      <Row title="COMEDIA" fetchUrl={requests.fetchComedyMovies} />
    </div>
  );
}

export default App;