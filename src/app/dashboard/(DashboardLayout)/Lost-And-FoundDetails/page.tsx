"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
import LostAndFoundReport from '@/app/components/views/LostAndFoundDetails/LostAndFoundDetailsView';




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
     <Breadcrumb title="LOST & FOUND-CLAIM BY OWNER" items={BCrumb}  /> 
<LostAndFoundReport></LostAndFoundReport>
    </PageContainer>
  )
}

export default Page