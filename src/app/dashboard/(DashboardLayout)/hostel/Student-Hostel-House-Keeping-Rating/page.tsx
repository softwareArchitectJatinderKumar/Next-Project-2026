"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import Breadcrumb from '../../layout/shared/breadcrumb/Breadcrumb';
import HostelHousekeepingRating from '@/app/components/views/HostelViews/StudentHostelHouseKeepingRating/StudentHostelHouseKeepingRating';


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
     <Breadcrumb title="Student Hostel Houseb Keeping Rating" items={BCrumb}  /> 

<HostelHousekeepingRating></HostelHousekeepingRating>
    </PageContainer>
  )
}

export default Page