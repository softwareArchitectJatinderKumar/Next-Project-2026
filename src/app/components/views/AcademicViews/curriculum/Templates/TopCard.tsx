"use client"
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { useSelector } from "@/store/hooks";
import { AppState } from "@/store/store";
import { useTheme } from "@mui/material/styles";
import Image from "next/image";
import { Course } from '@/app/api/interfaces/academicaffair/curriculum/interfaces';
import { useState } from 'react';
import { Box } from '@mui/material';
import { IconBook } from '@tabler/icons-react';
interface Props{course:Course;
  openDialog: (decision: boolean) => void;
  setCourse: (decision: Course) => void;
}
const TopCard:React.FC<Props>=({course,openDialog,setCourse})=>{
  const customizer = useSelector((state: AppState) => state.customizer);
  const theme = useTheme();
  const borderColor = theme.palette.divider;
  const [isHover,setIsHover]=useState<boolean>(false);
  return (
  <Card onClick={()=>{setCourse(course);openDialog(true)}} onMouseEnter={()=>{setIsHover(true)}} onMouseLeave={()=>{setIsHover(false)}}
  sx={{padding: 0,border: !customizer.isCardShadow? `1px solid ${borderColor}`: "none",position: "relative",cursor:"pointer",height:120}} 
  elevation={isHover?24:10} variant={!customizer.isCardShadow ? "outlined" : undefined}>
    <Image src={isHover?"/images/Homepageimage/top-error-shape.png":"/images/Homepageimage/top-warning-shape.png"} alt="img" className="top-img" width={59} height={81} loading="eager" priority/>
    <CardContent>
    <Box display="flex" alignItems="center">
    <IconBook width={45} height={32}/>
      <Typography variant="h3">{course.courseCode}</Typography>
    </Box>
      <Box display="flex" alignItems="center">
        <Typography component="span" variant="subtitle2" fontSize="14px" ml="3px">{course.courseName}</Typography>
        </Box>
    </CardContent>
  </Card>
  );
};
export default TopCard;