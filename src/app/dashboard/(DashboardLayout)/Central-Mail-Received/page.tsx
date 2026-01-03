"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
import CentralMailReceived from '@/app/components/views/Cms/CentralMailReceived';





const BCrumb = [
  {
    to: "/dashboard",
    title: "Home",
  },
  {
    title: "Academics",
  },
  

]; 

const Page = () => {
  return (
    <PageContainer title="Home Page" description="Student Dashboard">
     <Breadcrumb title="Central Mail Pending/Recevied Details" items={BCrumb}  /> 
     <CentralMailReceived></CentralMailReceived>
    </PageContainer>
  )
}

export default Page