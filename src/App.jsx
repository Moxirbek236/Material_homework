import { useState } from "react";
import Header from "./components/Header";
import Main from "./components/Main";
import { fetchMovies, movieEndpoints } from "./lib/moviesApi";

const FIRST_PAGE = 1;

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(FIRST_PAGE);
  const [totalPages, setTotalPages] = useState(FIRST_PAGE);
  const [activeEndpoint, setActiveEndpoint] = useState("");

  const handleFetchMovies = async (url, page = FIRST_PAGE) => {
    const safePage = Number.isInteger(page) ? page : Number.parseInt(page, 10) || FIRST_PAGE;

    setLoading(true);
    setError("");
    setCurrentPage(safePage);
    setActiveEndpoint(url);

    try {
      const data = await fetchMovies(url, safePage);
      setMovies(data.movies);
      setTotalPages(data.totalPages);
    } catch (fetchError) {
      setError(fetchError.message);
      setMovies([]);
      setTotalPages(FIRST_PAGE);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header
        onTopRatedClick={() => handleFetchMovies(movieEndpoints.topRated, FIRST_PAGE)}
        onPopularClick={() => handleFetchMovies(movieEndpoints.popular, FIRST_PAGE)}
        onUpcomingClick={() => handleFetchMovies(movieEndpoints.upcoming, FIRST_PAGE)}
      />
      <Main
        currentPage={currentPage}
        error={error}
        loading={loading}
        movies={movies}
        onPageChange={(page) => handleFetchMovies(activeEndpoint, page)}
        totalPages={totalPages}
      />
    </>
  );
}

export default App;
