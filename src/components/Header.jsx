import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

const inputSx = {
  "& .MuiOutlinedInput-root": {
    backgroundColor: "#22254b",
    color: "#fb923c",
    borderRadius: "8px",
    "& fieldset": {
      borderColor: "#4a4f84",
    },
    "&:hover fieldset": {
      borderColor: "#fb923c",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#fb923c",
    },
  },
  "& input::placeholder": {
    color: "#fb923c",
    opacity: 0.4,
  },
};

const buttonSx = {
  backgroundColor: "#22254b",
  borderRadius: "8px",
  color: "#fb923c",
  px: 2.25,
  py: 1,
  textTransform: "none",
  "&:hover": {
    backgroundColor: "#1b1d3b",
  },
};

function Header({ onTopRatedClick, onPopularClick, onUpcomingClick }) {
  return (
    <div className="bg-[#373b69] px-4 py-8 md:px-8">
      <div className="mx-auto flex max-w-[1000px] flex-col gap-5 font-['Poppins',sans-serif]">
        <Typography sx={{ color: "#e5e7eb", fontWeight: 700 }} variant="h5">
          Movie Browser
        </Typography>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} useFlexGap flexWrap="wrap">
          <Button
            value="top_rated"
            sx={buttonSx}
            type="button"
            variant="contained"
            onClick={onTopRatedClick}
          >
            Top kinolar
          </Button>
          <Button
            value="popular"
            sx={buttonSx}
            type="button"
            variant="contained"
            onClick={onPopularClick}
          >
            popular
          </Button>
          <Button
            value="upcoming"
            sx={buttonSx}
            type="button"
            variant="contained"
            onClick={onUpcomingClick}
          >
            upcoming
          </Button>
        </Stack>

        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={1.5}
          useFlexGap
          flexWrap="wrap"
          alignItems={{ md: "center" }}
        >
          <TextField
            id="search"
            placeholder="search"
            size="small"
            sx={inputSx}
            type="text"
          />
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <TextField
              id="min"
              placeholder="min"
              size="small"
              sx={inputSx}
              type="number"
            />
            <TextField
              id="max"
              placeholder="max"
              size="small"
              sx={inputSx}
              type="number"
            />
          </Stack>
          <TextField
            id="score"
            placeholder="score"
            size="small"
            sx={inputSx}
            type="number"
          />
          <Button
            sx={buttonSx}
            type="button"
            variant="contained"
          >
            button
          </Button>
        </Stack>
      </div>
    </div>
  );
}

export default Header;
