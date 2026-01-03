
"use client";
import React from "react";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import { Box, Button, Card, Grid, Typography } from "@mui/material";
import { Icon } from "@iconify/react";
import Percentage from "./Cgpa/cgpa";
import Attendence from "./Attendance/attendance";

const Attendenceper = () => {
  const profile = useSelector((state: ProfileState) => state.profile) as {
    profileData: { pendingFee: string | number }[];
  };

  // Convert pendingFee to number safely
  const pendingFees = Number(profile?.profileData?.[0]?.pendingFee ?? 0);

  // console.log("Pending Fee (as number):", pendingFees);

  return (
    <Box
      sx={{
        justifyContent: "space-between",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
          <Percentage />
        </Grid>

        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
          <Attendence />
        </Grid>
      </Grid>

      <Card
        id="fee"
        className="cardWithShadow"
        sx={{
          marginTop: { xs: 3, lg: 0 },
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 2,
        }}
      >
        <Box
          ml={2}
          display="flex"
          justifyContent="center"
          alignItems="center"
          mt={1}
        >
          <Box display="flex" alignItems="center">
            {/* Icon */}
            <Box px={1}>
              <Icon icon="material-symbols-light:currency-rupee-circle" width={55} />
            </Box>

            {/* Fee Info */}
            <Box display="flex" flexDirection="column" ml={2}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  cursor: "default",
                }}
              >
                <Typography
                  variant="subtitle1"
                  fontWeight={600}
                  fontSize={15}
                  sx={{ whiteSpace: "nowrap" }}
                >
                  Due Fee
                </Typography>

                <Typography
                  variant="subtitle1"
                  fontWeight={600}
                  color={
                    pendingFees < 1
                      ? "success.main"
                      : "#FF4D4D" // red if due
                  }
                >
                  {pendingFees === 0 ? "Nil" : pendingFees}
                </Typography>
              </Box>
            </Box>
          </Box>

          <Button
            size="large"
            variant="text"
            color="primary"
            href="/dashboard/StudentAccounts/studentfeedashboard"
            rel="noopener noreferrer"
            sx={{
              marginLeft: "auto",
              whiteSpace: "nowrap",
            }}
          >
            Pay Fee
          </Button>
        </Box>
      </Card>
    </Box>
  );
};

export default Attendenceper;
