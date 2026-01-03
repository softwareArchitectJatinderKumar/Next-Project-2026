"use client";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import {
  Card,
  Divider,
  Grid,
  Tabs,
  Tab,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React, { useState } from "react";
import MoocHeader from "./MoocHeader";
import MoocTerms from "./MoocTerms";
import MoocTermsMobile from "./MoocTermsMobile";
import MoocCourseRegistration from "./MoocCourseRegistration";
import MoocCourseRegistrationMobile from "./MoocCourseRegistrationMobile";
import MoocViewSection from "./MoocViewSection";
import MoocViewSectionMobile from "./MoocViewSectionMobile";

const BCrumb = [
  {
    to: "/dashboard",
    title: "Home",
  },
  {
    title: "Mooc Certificate",
  },
];

const Mooc = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [registration, setRegistration] = useState(true);
  return (
    <>
      <Breadcrumb title="Mooc Certificate" items={BCrumb} />

      <Grid container spacing={2}>

        <Card>
          <MoocHeader />

          <Tabs
            value={registration ? 0 : 1}
            onChange={(e, newValue) => setRegistration(newValue === 0)}
            textColor="primary"
            indicatorColor="primary"
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              mt: "2rem",
              mb: ".5rem",
              flexWrap: "wrap",
              "& .MuiTabs-flexContainer": {
                flexWrap: "wrap",
                justifyContent: {
                  xs: "center",
                  sm: "center",
                  md: "flex-start",
                },
              },
              "& .MuiTab-root": {
                fontWeight: 600,
                fontSize: {
                  xs: "0.8rem",
                  sm: "0.9rem",
                  md: "1rem",
                },
                px: 2,
                py: 1.2,
                minWidth: "auto",
              },
              "& .MuiTab-root.Mui-selected": {
                borderColor: "primary.main",
              },
            }}
          >
            <Tab label="Registration" />
            <Tab label="View Details" />
          </Tabs>

          <Divider sx={{ maxWidth: "100%", margin: "auto" }} />
        </Card>

        <Card sx={{ width: "100%" }}>
          {registration ? (
            <>
              {!isMobile ? <MoocTerms /> : <MoocTermsMobile />}
              <Divider sx={{ mx: "-24px", maxWidth: "90%", margin: "auto" }} />
              {!isMobile ? (
                <MoocCourseRegistration />
              ) : (
                <MoocCourseRegistrationMobile />
              )}
            </>
          ) : (
            <>{!isMobile ? <MoocViewSection /> : <MoocViewSectionMobile />}</>
          )}
        </Card>

        <Grid>
          <Divider sx={{ mx: "-24px", maxWidth: "90%", margin: "auto" }} />
        </Grid>
      </Grid>
    </>
  );
};

export default Mooc;
