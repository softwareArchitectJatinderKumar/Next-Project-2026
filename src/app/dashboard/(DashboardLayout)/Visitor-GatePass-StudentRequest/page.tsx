"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
import VisitorGatePass from '@/app/components/views/VisitorGatePassStudentRequestView/VisitorGatePassStudentRequestView';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';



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
     <Breadcrumb title="LPU Visitor Pass Request" items={BCrumb}  /> 
   <LocalizationProvider dateAdapter={AdapterDateFns}>
<VisitorGatePass></VisitorGatePass>
</LocalizationProvider>
    </PageContainer>
  )
}

export default Page