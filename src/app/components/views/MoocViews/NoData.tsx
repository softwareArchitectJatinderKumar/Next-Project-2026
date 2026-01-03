import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import SentimentDissatisfiedIcon from "@mui/icons-material/SentimentDissatisfied";

function NoData() {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      height="100%"
      padding={4}
    >
      <SentimentDissatisfiedIcon color="disabled" sx={{ fontSize: 30 }} />
      <Typography
        variant="h6"
        sx={{ fontSize: "12px" }}
        color="textSecondary"
        mt={2}
      >
        No data available
      </Typography>
    </Box>
  );
}

export default NoData;
