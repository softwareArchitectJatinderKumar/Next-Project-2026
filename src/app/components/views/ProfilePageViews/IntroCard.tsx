import React from "react";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import {
  IconMail,
  IconMapPin,
  IconUser,
  IconCalendarWeek,
  IconPhone

  
} from "@tabler/icons-react";
import { Typography, Stack, Divider, Grid, Box } from "@mui/material";
import ChildCard from "@/app/components/shared/ChildCard";
import ApartmentIcon from '@mui/icons-material/Apartment';
import Attendence from "../HomePageViews/AttendanceCgpa/Attendance/attendance";
import Percentage from "../HomePageViews/AttendanceCgpa/Cgpa/cgpa";
import Link from "next/link";
const IntroCard = () => {
  // Correct placement of useSelector hook
  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData: {
      hostelName: string;
      paCountryName: string;
      paDistrictName: string;
      paCityName: any;
      name: string;
      aggrAttendance: number;
      studentEmail: any;
      studentMobile: number;
      batchYear: number
    }[];
  };

  return (
    <Grid container spacing={2} alignItems="stretch" sx={{ lg: { height: "520px" } }}>
      <Grid size={{ xs: 12, md: 4, lg: 4 }}  >
        <ChildCard >
          <Typography
            textAlign="center"
            fontWeight={600}
            variant="h4"
            mt={-2}
            mb={1}
          >
            Personal Information
          </Typography>
          <Divider />

          <Stack direction="row" gap={2} alignItems="center" mt={2} mb={2}>
            <IconUser size={21} />
            <Typography variant="h6">
              {profilee.profileData[0]?.name||"User"}
            </Typography>
          </Stack>
        <Stack
  direction="row"
  gap={2}
  alignItems="center"
  mb={2}
  href={`mailto:${profilee.profileData[0]?.studentEmail}`}
  component={Link}
  style={{ color: "inherit", textDecoration: "none" }}
>
  <IconMail size={21} style={{ flexShrink: 0 }} />

  <Typography
    variant="h6"
    sx={{
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    }}
  >
    {profilee.profileData[0]?.studentEmail || "xxxx@lpu.in"}
  </Typography>
</Stack>

          <Stack direction="row" gap={2} alignItems="center" mb={2}>
            <IconPhone  />
            <Typography variant="h6">
              {profilee.profileData[0]?.studentMobile||"xxxxxxxxxx"}
            </Typography>
          </Stack>
          <Stack direction="row" gap={2} alignItems="center" mb={2} sx={{ wordBreak: "break-word" }}>
            <IconMapPin size={21} />
            {profilee.profileData[0]?.paCityName?(
               <Typography variant="h6">
              {profilee.profileData[0]?.paCityName},
              {profilee.profileData[0]?.paDistrictName},
              {profilee.profileData[0]?.paCountryName}
            </Typography>
            ):(<Typography variant="h6">xxxxxxx</Typography>)}
           
          </Stack>

          <Stack direction="row" gap={2} alignItems="center" mb={2}>
            <ApartmentIcon />
            <Typography variant="h6">
              Hostel: {profilee.profileData[0]?.hostelName || "Non-Hostler"}
            </Typography>
          </Stack>

          <Stack direction="row" gap={2} alignItems="center" mb={2}>
            <IconCalendarWeek />
            <Typography variant="h6">
              Batch: {profilee.profileData[0]?.batchYear||"NA"}
            </Typography>
          </Stack>


        </ChildCard>
      </Grid>

      <Grid size={{ xs: 12, md: 4, lg: 4 }} >
        <Percentage />
      </Grid>

      <Grid size={{ xs: 12, md: 4, lg: 4 }}>
        <Attendence />
      </Grid>
    </Grid>
  );
};

export default IntroCard;
