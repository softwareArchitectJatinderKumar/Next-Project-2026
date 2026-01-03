"use client"
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";

import CardMedia from "@mui/material/CardMedia";

import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";

import React, { Fragment, useEffect, useRef, useState } from "react";
import BlankCard from "@/app/components/shared/BlankCard";
import { ProfileState } from "@/store/store";
import { useSelector } from "@/store/hooks";
import ProfileTab from "./ProfileTab";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import { Icon } from "@iconify/react";
const BCrumb = [
  {
    title: "Home",
    to: "/dashboard",
    icon: "ic:baseline-home", // Optional
  },
  {
    title: "Profile", // No icon for this
  }
];
const ProfileBanner = () => {
  const ProfileImage = styled(Box)(() => ({
    backgroundImage: "linear-gradient(#50b2fc,#f44c66)",
    borderRadius: "50%",
    width: "110px",
    height: "110px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }));

  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData: {
      studentSection: any;
      programName: any;
      snap: string;
      name: string;
      studentEmail: any;
      cgpa: number;
      aggrAttendance: number;
    }[];
  };

  return (
    <>


      <Breadcrumb title="My Profile" items={BCrumb} titleIcon="mdi:account-circle-outline" />
      <Grid container spacing={3}>
        <Grid
          size={{
            sm: 12,
          }}
        >
          <BlankCard>
            <CardMedia
              component="img"
              image={"/images/backgrounds/profilebg-3.jpg"}
              alt={"profilecover"}
              width="100%"
              height="130px"

            />

            <Grid container spacing={2} justifyContent="center" alignItems="center">



              {/* CGPA (DESKTOP ONLY) */}
              <Grid
                sx={{
                  display: { xs: "none", lg: "block" },
                  order: { lg: 1 },
                }}
                size={{ lg: 4 }}
              >
                <Stack direction="row" justifyContent="center" textAlign="center" gap={6} m={3}>
                  <Box>
                    <Typography variant="h4" fontWeight={600}>
                      {profilee.profileData[0]?.cgpa || 0}
                    </Typography>
                    <Typography variant="h6" color="textSecondary">
                      CGPA
                    </Typography>
                  </Box>
                </Stack>
              </Grid>



              <Grid
                sx={{
                  order: { xs: 1, sm: 1, lg: 2 },
                }}
                size={{ lg: 4, md: 4, sm: 12, xs: 12 }}
              >
                <Box
                  display="flex"
                  justifyContent="center"
                  alignItems="center"
                  textAlign="center"
                  sx={{
                    mt: { xs: "-60px", sm: "-70px", md: "-80px", lg: "-85px" },   // 👈 FIXED HERE
                    position: "relative",
                    zIndex: 10,   // keep avatar above background
                  }}
                >
                  <Box display="flex" flexDirection="column" alignItems="center">
                    <ProfileImage>
                      {profilee.profileData[0]?.snap ? (<Avatar
                        src={`data:image/jpg;base64,${profilee.profileData[0]?.snap}`}
                        alt="profileImage"
                        sx={{
                          width: { xs: 85, sm: 95, lg: 100 },
                          height: { xs: 85, sm: 95, lg: 100 },
                          borderRadius: "50%",
                          border: "4px solid #fff",
                        }}
                      />) : (
                        <Avatar sx={{ width: 100, height: 100, margin: "auto" }} />
                      )}


                    </ProfileImage>


                    {profilee.profileData[0]?.name ? (<Box mt={1}>
                      <Typography fontWeight={600} variant="h5" textAlign="center">
                        {profilee.profileData[0]?.name}
                      </Typography>
                      <Typography color="textSecondary" variant="h6" fontWeight={400} textAlign="center" sx={{ wordBreak: "break-word" }}>
                        {profilee.profileData[0]?.programName}
                        {profilee.profileData[0]?.studentSection}
                      </Typography>
                    </Box>) : (<Box mt={1}>
                      <Typography color="textSecondary" variant="h6" fontWeight={400} textAlign="center">User</Typography>
                    </Box>)}
                  </Box>
                </Box>
              </Grid>


              {/* Attendance (DESKTOP ONLY) */}
              <Grid
                sx={{
                  display: { xs: "none", lg: "block" },
                  order: { lg: 3 },
                }}
                size={{ lg: 4 }}
              >
                <Stack direction="row" justifyContent="center" textAlign="center" gap={6} my={2}>
                  <Box>
                    <Typography variant="h4" fontWeight={600}>
                      {profilee.profileData[0]?.aggrAttendance || 0} %
                    </Typography>
                    <Typography variant="h6" color="textSecondary">
                      Attendance
                    </Typography>
                  </Box>
                </Stack>
              </Grid>



            </Grid>
            <Box
              sx={{
                display: { xs: "flex", sm: "flex", lg: "none" },
                justifyContent: "space-between",
                px: 3,
                mt: 3,
                width: "100%",
              }}
            >
              {/* CGPA */}
              <Box textAlign="center">
                <Typography variant="h5" fontWeight={600}>
                  {profilee.profileData[0]?.cgpa || 0}
                </Typography>
                <Typography color="textSecondary" variant="body1">
                  CGPA
                </Typography>
              </Box>

              {/* Attendance */}
              <Box textAlign="center">
                <Typography variant="h5" fontWeight={600}>
                  {profilee.profileData[0]?.aggrAttendance || 0} %
                </Typography>
                <Typography color="textSecondary" variant="body1">
                  Attendance
                </Typography>
              </Box>
            </Box>


            <ProfileTab />
          </BlankCard>
        </Grid>
      </Grid>

    </>
  );
};

export default ProfileBanner;
