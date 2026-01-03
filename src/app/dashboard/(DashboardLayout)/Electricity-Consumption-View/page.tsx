"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
import HostelElectricityUnitDetails from '@/app/components/views/ElectricityConsumptionView/ElectricityConsumptionView';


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
     <Breadcrumb title="Electricity Unit Consumption" items={BCrumb}  /> 
<HostelElectricityUnitDetails></HostelElectricityUnitDetails>

    </PageContainer>
  )
}

export default Page