import Box from "@mui/material/Box";
import LinearProgress from "@mui/material/LinearProgress";

export default function Loader() {
  return (
    <Box sx={{ width: "100%", color: "#0165fc" }}>
      <LinearProgress color="inherit" />
    </Box>
  );
}
