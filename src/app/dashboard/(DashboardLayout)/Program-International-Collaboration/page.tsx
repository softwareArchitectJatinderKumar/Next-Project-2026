"use client";
import PageContainer from '@/app/components/container/PageContainer'
import ProgramforInternationalCollaboration from '@/app/components/views/Research/ProgramforInternationalCollaboration';
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';

const BCrumb = [
  {
    to: "/dashboard",
    title: "Home",
  },
  {
    title: "Research",
  },
  

];
const Page = () => {
  return (
    <PageContainer title="Home Page" description="Student Dashboard">
       <Breadcrumb title="Program-International-Collaboration" items={BCrumb}  />
  <ProgramforInternationalCollaboration></ProgramforInternationalCollaboration>
    </PageContainer>
  )
}

export default Page