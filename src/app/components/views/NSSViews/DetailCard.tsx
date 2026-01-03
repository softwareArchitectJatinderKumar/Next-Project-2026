import React, { useState } from 'react'
import { IconDotsVertical, IconEye, IconEyeOff, IconMail, IconPhone, IconVideo } from '@tabler/icons-react';
import { useSelector } from 'react-redux'; 
import { AppState } from '@/store/store';
import { useTheme } from "@mui/material/styles";
import Card from '@mui/material/Card';
import Image from "next/image";
import { Icon } from "@iconify/react";
import { Box, CardContent, Grid, IconButton, Stack, Typography } from '@mui/material';
import { ProfileState } from "@/store/store";

const DetailCard = () => {
    const customizer = useSelector((state: AppState) => state.customizer);
    const theme = useTheme();
     const borderColor = theme.palette.divider;
     const [stats, setStats] = useState(
           {
                  
                    subtitle: "Basic Detail",
                    icon: "/images/Homepageimage/top-info-shape.png",
                    iconsm: <Icon icon="carbon:event" width="30" height="30" />,
                  },
         );
           const profilee = useSelector((state: ProfileState) => state.profile) as {
             profileData: {
               paCountryName: string;
               paDistrictName: string;
               paCityName: any;
               name: string;
               aggrAttendance: number;
               studentEmail: any;
               studentMobile: number;
             }[];
           };
  return (
    
    <Card
    sx={{
      cursor: "pointer",
      height: "150px",       
      padding: 0,
      border: !customizer.isCardShadow ? `1px solid ${borderColor}` : "none",
      backgroundColor: "primary.main",
      color: "white",
      position: "relative",
      transition: "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
      "&:hover": {
        transform: "translateY(-5px)",
        boxShadow: "0px 10px 20px rgba(0,0,0,0.2)",
      },
    }}
    elevation={customizer.isCardShadow ? 9 : 0}
    variant={!customizer.isCardShadow ? "outlined" : undefined}
 
  >
    
    {stats.icon && <Image src={stats.icon} alt="icon" className="top-img" width={59} height={81} />}
    <CardContent>
      <Stack direction="row" spacing={4}>
      <Typography variant="h4" sx={{ whiteSpace: "nowrap", display: "flex", justifyContent: "center", alignItems: "center" }}>
        
        {profilee.profileData[0]?.name}
      </Typography>
      
      </Stack>
      <Stack direction="row" spacing={4}>
      <Typography mb={3} component="span" variant="subtitle2" sx={{ whiteSpace: "nowrap", display: "flex", justifyContent: "center", alignItems: "center" }}>
        {/* {stat.subtitle} */}
        {profilee.profileData[0]?.paCityName},{" "}
        {profilee.profileData[0]?.paDistrictName},{" "}
        {profilee.profileData[0]?.paCountryName}
      </Typography>
      </Stack>
      <Typography mb={3} component="span" variant="subtitle2" sx={{ whiteSpace: "nowrap", display: "flex", justifyContent: "center", alignItems: "center" }}>
        {/* {stat.subtitle} */}
        <IconButton aria-label="phone">
        <IconPhone stroke={1.5} />
      </IconButton>
      {profilee.profileData[0]?.studentMobile}
      <IconButton aria-label="email">
        <IconMail stroke={1.5} />
      </IconButton>
      {profilee.profileData[0]?.studentEmail}
       
      </Typography>
      
       
    </CardContent>
  </Card>
   
  )
}

export default DetailCard