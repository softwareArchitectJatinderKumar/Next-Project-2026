"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
import HostelConfiscationAcknowledgement from '@/app/components/views/HostelConfiscationItemAcknowledgement/HostelConfiscation';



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
     <Breadcrumb title="Hostel Confiscation Item Acknowledgement by Student" items={BCrumb}  /> 
<HostelConfiscationAcknowledgement></HostelConfiscationAcknowledgement>
    </PageContainer>
  )
}

export default Page