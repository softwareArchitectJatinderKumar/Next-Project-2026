"use client";
import PageContainer from '@/app/components/container/PageContainer'
import StudentRfidLogsView from '@/app/components/views/studentRfidLogs/StudentRfidLogsView';
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
import SpecialMessFoodRequestView from '@/app/components/views/SpecialMessFoodRequestViews/SpecialMessFooodRequestView';
const BCrumb = [
    {
      to: "/dashboard",
      title: "Home",
    },
    {
      title: "Hostel",
    },
    
  
  ];
const SpecialFoodRequest = () => {
  return (
    <PageContainer title="Home Page" description="Student Dashboard">
    <Breadcrumb title="Special Food Request(Hostel Sick Student)" items={BCrumb}  />
<SpecialMessFoodRequestView></SpecialMessFoodRequestView>
   </PageContainer> 
  )
}

export default SpecialFoodRequest