import { Box, Card, Grid, Typography } from "@mui/material";
import React from "react";
import UserAgentInfo from "./userAgent";


const AlumniMentorHeader = () => {

  return (
    <>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <Typography
            align="center"
            fontWeight="bold"
            sx={{
              mb: 4,
              fontSize: { xs: "1.2rem", sm: "1.4rem", md: "1.6rem", lg: "1.8rem" },
              wordBreak: "break-word",
            }}
          >
            Alumni Mentor Selection
          </Typography>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Typography
            variant="h6"
            align="center"
            sx={{
              fontSize: { xs: ".8rem", sm: ".85rem", md: ".9rem", lg: "1rem" },
              mb: 2,
              fontWeight: "normal",
            }}
          >
            <strong>Note:</strong> If you are not able to select any particular alumni mentor, it means already 5 students have selected the same.
          </Typography>
        </Grid>
       
          
      </Grid>
    </>
  );
};

export default AlumniMentorHeader;
