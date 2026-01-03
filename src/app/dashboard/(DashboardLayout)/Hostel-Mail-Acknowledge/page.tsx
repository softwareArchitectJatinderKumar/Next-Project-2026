"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
import HostelMailAcknowledgeView from '@/app/components/views/HostelMailAcknowledge/HostelMailAcknowledgeView';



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
     <Breadcrumb title="Hostel Mailing Acknowledgement Receipt" items={BCrumb}  /> 
<HostelMailAcknowledgeView></HostelMailAcknowledgeView>
    </PageContainer>
  )
}

export default Page