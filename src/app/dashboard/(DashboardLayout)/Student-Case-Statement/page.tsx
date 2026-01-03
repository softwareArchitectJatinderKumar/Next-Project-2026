"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import StudentCaseStatement from '@/app/components/views/UploadCaseStatement/UploadCaseStatementView';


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
     <Breadcrumb title="Student Case Statement" items={BCrumb}  /> 
        <LocalizationProvider dateAdapter={AdapterDateFns}>
<StudentCaseStatement></StudentCaseStatement>
</LocalizationProvider>
    </PageContainer>
  )
}

export default Page