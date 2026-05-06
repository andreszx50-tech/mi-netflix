import React, { useState, useEffect } from 'react';
import axios from './axios';
import './Row.css';
import YouTube from 'react-youtube';
import movieTrailer from 'movie-trailer';

const base_url = "https://image.tmdb.org/t/p/original/";

function Row({ title, fetchUrl }) {
  const [movies, setMovies] = useState([]);
  const [trailerUrl, setTrailerUrl] = useState("");

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(fetchUrl);
      setMovies(request.data.results);
      return request;
    }
    fetchData();
  }, [fetchUrl]);

  // Configuración del reproductor de YouTube
  const opts = {
    height: "390",
    width: "100%",
    playerVars: {
      autoplay: 1,
    },
  };

  const handleClick = (movie) => {
    if (trailerUrl) {
      setTrailerUrl(''); // Si ya hay un video abierto, lo cerramos
    } else {
      // Intentamos buscar el tráiler usando el nombre de la película
      movieTrailer(movie?.title || movie?.name || movie?.original_name || "")
        .then((url) => {
          // Extraemos el ID del video de la URL de YouTube
          const urlParams = new URLSearchParams(new URL(url).search);
          setTrailerUrl(urlParams.get("v"));
        })
        .catch((error) => console.log("Error buscando el tráiler: ", error));
    }
  };

  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row__posters">
        {movies.map(movie => (
          <img
            key={movie.id}
            onClick={() => handleClick(movie)} // Al hacer clic, se activa la función
            className="row__poster"
            src={`${base_url}${movie.poster_path}`} 
            alt={movie.name}
          />
        ))}
      </div>
      {/* Si hay una URL de tráiler, mostramos el video */}
      {trailerUrl && <YouTube videoId={trailerUrl} opts={opts} />}
    </div>
  );
}

export default Row;