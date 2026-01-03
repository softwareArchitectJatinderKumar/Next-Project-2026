"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
import StudentMakeupAdjustment from '@/app/components/views/StudentMakeupAdjustment/StudentMakeupAdjustment';


const BCrumb = [
  {
    to: "/dashboard",
    title: "Home",
  },
  {
    title: "Academic",
  },
  

];

const Page = () => {
  return (
    <PageContainer title="Home Page" description="Student Dashboard">
     <Breadcrumb title="Makeup and Adjustment Details" items={BCrumb}  /> 
<StudentMakeupAdjustment></StudentMakeupAdjustment>
    </PageContainer>
  )
}

export default Page