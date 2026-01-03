'use client'
import Grid from '@mui/material/Grid';
import Banner from '../Templates/Banner';
import { useEffect, useState } from 'react';
import { Supervisor, SupervisorDetails } from '@/app/api/interfaces/academicaffair/capstone/interfaces';
import { Card, CardContent, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material';
interface Props{
    supervisor:Supervisor;
}
const SupervisorInfoPanel:React.FC<Props>=({supervisor})=>{
    const [details,setDetails]=useState<SupervisorDetails>();
    useEffect(()=>{
        setDetails({UId:12343,Name:"Dr.Varun Dogra",ParentDomain:"Programming-II",AreaOfSpecializationInterest:
        ["Natural Language Processing","Machine Learning","Data Science","Web Development","Financial Markets"],
        Projects:["Artificial Intelligence", "Machine Learning", "Data Science", "Cybersecurity", "Software Engineering", 
        "Computer Networks", "Database Systems", "Human-Computer Interaction", "Cloud Computing", 
        "Quantum Computing", "Computer Graphics", "Computer Vision", "Natural Language Processing", 
        "Robotics", "Distributed Systems", "Theoretical Computer Science", "Embedded Systems", 
        "Game Development", "Blockchain", "Big Data", "Data Engineering", "Internet of Things (IoT)", 
        "Computational Biology", "Augmented Reality", "Virtual Reality", "Bioinformatics"]
        })
    },[]);
    return(
        <div>
    {details && <Grid container spacing={3} alignItems="stretch">
        <Grid size={{ xs: 12, sm: 6, lg: 6, md: 6 }}>
        <Banner SupervisorDetails={details}/>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 6, md: 6 }} >
        <Card elevation={10} style={{ padding: '16px', height: '100%' }}>
        <CardContent sx={{ p: '0px' }}>
        <Typography variant="h6" component="div" sx={{position: 'sticky',top: 0,padding: 1,zIndex: 1,}}>
          UG Projects Guided
        </Typography>
        <List sx={{ maxHeight: '300px', overflow: 'auto' }}>
  {details.Projects.map((project,index)=>{
        return  <ListItem key={project} disablePadding>
                <ListItemButton>
                <ListItemIcon>
                {index+1}
                </ListItemIcon>
                <ListItemText primary={project}/>
                </ListItemButton>
                </ListItem>})}
      </List>
        </CardContent>
        </Card>
        </Grid>
        </Grid>}
        </div>
    )
}
export default SupervisorInfoPanel;