"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
import SummerTermHostelBookingView from '@/app/components/views/SummerTermHostelBookingView/SummerTermHostelBookingView';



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
     <Breadcrumb title="Hostel Booking For Summer-Term" items={BCrumb}  /> 
<SummerTermHostelBookingView></SummerTermHostelBookingView>
    </PageContainer>
  )
}

export default Page