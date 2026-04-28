import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import CircularProgress from "@mui/material/CircularProgress";
import Pagination from "@mui/material/Pagination";
import Typography from "@mui/material/Typography";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function Main({ movies, loading, error, currentPage, onPageChange, totalPages }) {
  if (loading) {
    return (
      <div className="mx-auto flex min-h-[300px] max-w-[1000px] items-center justify-center px-4 py-8 font-['Poppins',sans-serif]">
        <CircularProgress sx={{ color: "#fb923c" }} />
      </div>
    );
  }

  if (error) {
    return (
      <Box className="mx-auto max-w-[1000px] px-4 py-8 font-['Poppins',sans-serif]">
        <Alert severity="error" sx={{ backgroundColor: "#3f2430", color: "#fecdd3" }}>
          {error}
        </Alert>
      </Box>
    );
  }

  return (
    <Box className="mx-auto max-w-[1000px] px-4 py-8 font-['Poppins',sans-serif]">
      <Box className="flex flex-wrap items-start justify-center gap-5 md:justify-between">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <Card
              key={movie.id}
              sx={{
                mt: 2.5,
                width: "100%",
                maxWidth: 300,
                backgroundColor: "#373b69",
                color: "#eee",
                position: "relative",
                borderRadius: "3px",
                boxShadow: "0.2px 4px 5px rgb(0 0 0 / 10%)",
              }}
            >
              <CardMedia
                component="img"
                height="420"
                src={
                  movie.poster_path
                    ? `${IMAGE_BASE_URL}${movie.poster_path}`
                    : "https://via.placeholder.com/500x750?text=No+Image"
                }
                alt={movie.title}
                sx={{ objectFit: "cover" }}
              />

              <CardContent
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: 1.5,
                  p: 2,
                  "&:last-child": {
                    pb: 2,
                  },
                }}
              >
                <Typography sx={{ fontSize: "1rem", fontWeight: 600, lineHeight: 1.5 }} variant="h6">
                  {movie.title}
                </Typography>
                <Typography
                  sx={{
                    backgroundColor: "#22254b",
                    borderRadius: "3px",
                    color: "#fb923c",
                    fontWeight: 700,
                    px: 1,
                    py: 0.5,
                  }}
                  variant="body2"
                >
                  {movie.vote_average}
                </Typography>
              </CardContent>
              <Typography
                sx={{
                  position: "absolute",
                  right: "13px",
                  bottom: "7px",
                  backgroundColor: "#22254b",
                  borderRadius: "3px",
                  color: "#fb923c",
                  fontSize: "15px",
                  px: 1,
                  py: 0.5,
                }}
                variant="caption"
              >
                {movie.release_date}
              </Typography>
            </Card>
          ))
        ) : (
          <Typography className="w-full py-10 text-center text-orange-300" variant="body1">
            Top kinolarni ko'rish uchun tugmani bosing.
          </Typography>
        )}
      </Box>
      {totalPages > 1 ? (
        <Box className="mt-10 flex justify-center">
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={(_, page) => onPageChange(page)}
            sx={{
              "& .MuiPaginationItem-root": {
                color: "#fb923c",
              },
              "& .Mui-selected": {
                backgroundColor: "#373b69 !important",
                color: "#fb923c",
              },
            }}
          />
        </Box>
      ) : null}
    </Box>
  );
}


export default Main;
