"use client"
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { useSelector } from "@/store/hooks";
import { AppState } from "@/store/store";
import { useTheme } from "@mui/material/styles";
import Image from "next/image";
import { Company, CompetitiveExamType } from '@/app/api/interfaces/academicaffair/studentAcademicBenefit/interfaces';
import { useState } from 'react';
import { Avatar, Box } from '@mui/material';
interface Props{
  Company?:Company;
  openDialog: (decision: boolean) => void;
  CompetitiveExamType?:CompetitiveExamType;
}
const TopCard:React.FC<Props>=({Company,openDialog,CompetitiveExamType})=>{
  const customizer = useSelector((state: AppState) => state.customizer);
  const theme = useTheme();
  const borderColor = theme.palette.divider;
  const [isHover,setIsHover]=useState<boolean>(false);
  return (
  <Card onClick={()=>{openDialog(true)}} onMouseEnter={()=>{setIsHover(true)}} onMouseLeave={()=>{setIsHover(false)}}
  sx={{'& .MuiTypography-root': { color:'white'}, padding: 0,border: !customizer.isCardShadow? `1px solid ${borderColor}`: "none",
  backgroundColor: "primary.main", position: "relative",cursor:"pointer"}} 
  elevation={isHover?24:0} variant={!customizer.isCardShadow ? "outlined" : undefined}>
    <Image src={isHover?"/images/Homepageimage/top-error-shape.png":"/images/Homepageimage/top-warning-shape.png"} alt="img" className="top-img" width={59} height={81} loading="eager" priority/>
    <CardContent>
    <Box display="flex" alignItems="center">
      <Typography variant="h4">
        {Company?Company.companyName:""}{CompetitiveExamType?CompetitiveExamType.examType:""}
      </Typography>
      {CompetitiveExamType && <Typography component="span" variant="subtitle2">
        {"---"+CompetitiveExamType.score}
      </Typography>}
      <br/>
      <br/>
    </Box>
      {Company && <Box display="flex" alignItems="center">
        <Typography component="span" variant="subtitle2" fontSize="14px" ml="3px">
        Offer Category : &nbsp;
        </Typography>
        <Avatar sx={{bgcolor:isHover?"error.main":"warning.main", width: 35, height: 35 }}>{Company.companyCategory}</Avatar>
        </Box>}
        <br/>
        {Company && <Typography component="span" variant="subtitle2">
        {" ("}{Company.salaryPackage}{")"}
      </Typography>}
      {Company && <Typography component="span" variant="subtitle2">
        {Company.internshipPlacement?" Internship":" Placement"}
      </Typography>}
    </CardContent>
  </Card>
  );
};
export default TopCard;