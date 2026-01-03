"use client";
import { Grid, Typography } from "@mui/material";
import React, { useContext } from "react";

const DateDisplay = ({ startDate, endDate }: any) => {
   
    return (
        <Grid container spacing={2} sx={{ display: "flex" }}>
            {/* Start Date */}
            <Grid
                size={{ xs: 12, sm: 6 }}
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: "5px",
                    px: 2,
                    py: 1.5,
                    boxShadow: "0 1px 5px rgba(0, 0, 0, 0.16)",
                }}
            >
                <Typography>
                    <strong>Start Date: </strong>{"   "}
                    {startDate || "-"}
                </Typography>
            </Grid>

            {/* End Date */}
            <Grid
                size={{ xs: 12, sm: 6 }}
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: "5px",
                    px: 2,
                    py: 1.5,
                    boxShadow: "0 1px 5px rgba(0, 0, 0, 0.16)",
                }}
            >
                <Typography>
                    <strong>End Date:</strong>{" "}
                    {endDate || "-"}
                </Typography>
            </Grid>
        </Grid>
    );
};

export default DateDisplay;
