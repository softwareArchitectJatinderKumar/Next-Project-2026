"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
import InternationalStudentsResidence from '@/app/components/views/ResidenceDetailsforDayScholars/ResidenceDetailsforDayScholarsView';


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
     <Breadcrumb title="Student Residence Form" items={BCrumb}  /> 

<InternationalStudentsResidence></InternationalStudentsResidence>
    </PageContainer>
  )
}

export default Page