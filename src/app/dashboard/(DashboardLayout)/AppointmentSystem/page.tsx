"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
import AppointmentSystemView from '@/app/components/views/AppointmentSystemViews/AppointmentSystemView';


const BCrumb = [
  {
    to: "/dashboard",
    title: "Home",
  },
  {
    title: "Academic",
  },
  

];

const Page = () => {
  return (
    <PageContainer title="Home Page" description="Student Dashboard">
     <Breadcrumb title="Appointment Booking " items={BCrumb}  /> 
<AppointmentSystemView></AppointmentSystemView>
    </PageContainer>
  )
}

export default Page