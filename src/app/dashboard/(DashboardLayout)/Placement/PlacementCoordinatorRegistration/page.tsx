 
"use client"

import React from 'react';
import Box from '@mui/material/Box';
import PageContainer from '@/app/components/container/PageContainer';
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import {   Tab,useMediaQuery } from "@mui/material";   
import { TabContext, TabList, TabPanel } from '@mui/lab'; 
import PlacementCoordinatorRegForm from '@/app/components/views/Placement/PlacementCoordinatorRegistration/PlacementCoordinatorRegForm';
import BlankCard from '@/app/components/shared/BlankCard';
 

const BCrumb = [
  {
    to: "/dashboard",
    title: "Home",
  },
  {
    title: "Academic",
  },
  {
    title: "Placement Services",
  },
  {
    title: "Placement Coordinator Registration",
  },  
];

 

const PlacementCoordinatorRegistration = () => {
    const [value, setValue] = React.useState('1');
    const isMobile = useMediaQuery((theme) => theme.breakpoints.down('sm'));
    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        setValue(newValue);
      };
   
  return (
    <PageContainer title="PlacementCoordinatorRegistration" description="this is Placement Coordinator Registration">
       <Breadcrumb title="Placement Coordinator Registration" items={BCrumb}  />
       {/* <AppCard> */}
          
        <TabContext value={value}>
          
          <Box sx={{ borderBottom: 1, borderColor: (theme: any) => theme.palette.divider }}>
            {/* <TabList  orientation={isMobile ? 'horizontal' : 'vertical'} onChange={handleChange} aria-label="Placement Coordinator Registration"> */}
            <TabList  orientation= 'horizontal'  onChange={handleChange} aria-label="Placement Coordinator Registration">
              <Tab label="Placement Coordinator Registration" value="1"   />
              {/* <Tab label=" Registration 2" value="2"  /> */}
            </TabList>
          </Box>
          
          <BlankCard>
          <TabPanel value="1">         
            <PlacementCoordinatorRegForm/>
          </TabPanel>
          {/* <TabPanel value="2">
                <PlacementCoordinatorRegForm/>
         </TabPanel> */}
         </BlankCard>
          </TabContext>
       
        {/* </AppCard> */}
    </PageContainer>
  );
};

export default PlacementCoordinatorRegistration;
