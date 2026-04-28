const API_KEY = "dcea1fd7b3e65d34387ad6de7ef9cc5e";
const BASE_URL = "https://api.themoviedb.org/3/movie";
const MOVIES_LIMIT = 10;
const MAX_PAGE = 500;

export const movieEndpoints = {
  topRated: `${BASE_URL}/top_rated?api_key=${API_KEY}`,
  popular: `${BASE_URL}/popular?api_key=${API_KEY}`,
  upcoming: `${BASE_URL}/upcoming?api_key=${API_KEY}`,
};

function normalizePage(page) {
  const parsedPage = Number.parseInt(page, 10);

  if (Number.isNaN(parsedPage)) {
    return 1;
  }

  return Math.min(Math.max(parsedPage, 1), MAX_PAGE);
}

function buildMoviesUrl(url, page) {
  const parsedUrl = new URL(url);
  parsedUrl.searchParams.set("page", normalizePage(page));
  parsedUrl.searchParams.set("limit", MOVIES_LIMIT);

  return parsedUrl.toString();
}

export async function fetchMovies(url, page = 1) {
  const response = await fetch(buildMoviesUrl(url, page));
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.status_message || "Kinolarni yuklab bo'lmadi.");
  }

  return {
    movies: (data.results ?? []).slice(0, MOVIES_LIMIT),
    totalPages: Math.min(data.total_pages ?? 1, MAX_PAGE),
  };
}
