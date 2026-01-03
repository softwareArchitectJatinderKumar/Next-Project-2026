"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
import HostelMutualShiftingView from '@/app/components/views/HostelMutualShifting/HostelMutualShiftingView';



const BCrumb = [
  {
    to: "/dashboard",
    title: "Home",
  },
  {
    title: "Hostel",
  },
  

];

const Page = () => {
  return (
    <PageContainer title="Home Page" description="Student Dashboard">
     <Breadcrumb title="Hostel Mutual Shiftting" items={BCrumb}  /> 
        <LocalizationProvider dateAdapter={AdapterDateFns}>
<HostelMutualShiftingView></HostelMutualShiftingView>
</LocalizationProvider>
    </PageContainer>
  )
}

export default Page