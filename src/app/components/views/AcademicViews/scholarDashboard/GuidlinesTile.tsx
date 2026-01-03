"use client"
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { useSelector } from "@/store/hooks";
import { AppState } from "@/store/store";
import { useTheme } from "@mui/material/styles";
import Image from "next/image";
import { useState } from 'react';
import { Guideline } from '@/app/api/interfaces/academicaffair/scholarDashboard/interfaces';
import { IconFileTypePdf } from '@tabler/icons-react';
interface Props{
    item:Guideline;
}
const GuidelinesTile:React.FC<Props>=({item})=>{
  const customizer = useSelector((state: AppState) => state.customizer);
  const theme = useTheme();
  const borderColor = theme.palette.divider;
  const [isHover,setIsHover]=useState<boolean>(false);
  return (
  <Card onClick={() => window.open(item.GuidelineFile, "_blank")} onMouseEnter={()=>{setIsHover(true)}} onMouseLeave={()=>{setIsHover(false)}}
  sx={{'& .MuiTypography-root': { color:'white'}, padding: 0,border: !customizer.isCardShadow? `1px solid ${borderColor}`: "none",
  backgroundColor: "primary.main", position: "relative",cursor:"pointer"}} 
  elevation={isHover?24:0} variant={!customizer.isCardShadow ? "outlined" : undefined}>
    <Image src={isHover?"/images/Homepageimage/top-error-shape.png":"/images/Homepageimage/top-warning-shape.png"} alt="img" className="top-img" width={59} height={81} loading="eager" priority/>
    <CardContent>
      <Typography variant="h6">
        <IconFileTypePdf width={25} height={25}/>{"  "+item.GuidelineTitle}
      </Typography>
    </CardContent>
  </Card>
  );
};
export default GuidelinesTile;