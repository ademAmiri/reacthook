import React, { useState } from "react";
import MovieList from "./MovieList";
import Filter from "./Filter";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A thief enters people's dreams.",
      posterURL: "https://m.media-amazon.com/images/I/51s+UqYp-4L._AC_.jpg",
      rating: 5,
    },
    {
      title: "Interstellar",
      description: "A journey through space and time.",
      posterURL: "https://m.media-amazon.com/images/I/81kGkKDF5+L._AC_SY679_.jpg",
      rating: 4,
    },
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [rateFilter, setRateFilter] = useState(0);

  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
  });

  const addMovie = () => {
    if (!newMovie.title || !newMovie.posterURL) return alert("Fill all fields!");
    setMovies([...movies, newMovie]);
    setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= rateFilter
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1> Movie App</h1>

      <Filter setTitleFilter={setTitleFilter} setRateFilter={setRateFilter} />

      <h2>Add Movie</h2>
      <input
        type="text"
        placeholder="Title"
        value={newMovie.title}
        onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
      />
      <input
        type="text"
        placeholder="Description"
        value={newMovie.description}
        onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
      />
      <input
        type="text"
        placeholder="Poster URL"
        value={newMovie.posterURL}
        onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })}
      />
      <input
        type="number"
        placeholder="Rating"
        value={newMovie.rating}
        onChange={(e) => setNewMovie({ ...newMovie, rating: Number(e.target.value) })}
      />
      <button onClick={addMovie}>Add</button>

      <hr />
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
