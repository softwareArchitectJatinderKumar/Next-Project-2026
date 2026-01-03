import React from 'react';
import CardContainer from '@/app/components/views/AcademicViews/Templates/CardContainer';
import { Box, Stack,Typography } from '@mui/material';
import { NavigationTab,variants } from '@/app/api/interfaces/academicaffair/interfaces';
import { IconCircle } from '@tabler/icons-react';
interface Props{ 
    icon?:React.ReactNode;
    title:string; 
    typographyVariant?:variants["typography"]; 
    colour?:string;
    elevation?:number;
    minElevation?:number;
    maxElevation?:number;
    padding?:string;
    margin?:string;
    navigationTabs:NavigationTab[];
}
const PageTitleAndNavigationTopBar:React.FC<Props> = ({icon,title,typographyVariant="h4",colour,elevation,minElevation,maxElevation,padding,margin,navigationTabs}) => {
return (
    <CardContainer colour={colour} elevation={elevation} minElevation={minElevation} maxElevation={maxElevation} padding={padding} margin={margin}>
        <Stack direction={{lg:"row",md:"row",sm:"column",xs:"column"}}>
        <Stack direction="row">{icon}<Typography variant={typographyVariant} mb={1}>&nbsp;{title}</Typography></Stack>
        <Stack alignItems="center" direction="row" flexWrap="wrap" justifyContent="flex-start" style={{ marginLeft: 'auto' }} spacing={1}>
        {navigationTabs.map((tab,index)=>{
            return <Stack alignItems="center" direction="row" key={index} spacing={1}>{tab.icon}<Typography sx={{'& a':{color:'inherit',textDecoration: 'none'}}}
            color="textSecondary"><a href={tab.link}>{tab.title}</a></Typography><IconCircle size="5" fill="textSecondary" fillOpacity={"0.6"}/></Stack>
        })}
        <Typography color="textSecondary">{title}</Typography>
        </Stack>
        </Stack>
    </CardContainer>
);
}
export default PageTitleAndNavigationTopBar;