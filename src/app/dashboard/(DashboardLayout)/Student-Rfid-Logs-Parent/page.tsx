"use client";
import PageContainer from '@/app/components/container/PageContainer'
import StudentRfidLogsView from '@/app/components/views/studentRfidLogs/StudentRfidLogsView';
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';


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
     <Breadcrumb title="RFID/Library/Hostel Leave/Report Log" items={BCrumb}  /> 
<StudentRfidLogsView></StudentRfidLogsView>
    </PageContainer>
  )
}

export default Page