"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
import AppointmentSystemView from '@/app/components/views/AppointmentSystemViews/AppointmentSystemView';
import DiscussionRoomBooking from '@/app/components/views/DiscussionRoomBooking/DiscussionRoomBooking';
import {  LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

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
     <Breadcrumb title="Book Discussion Room / Carrel" items={BCrumb}  /> 
     <LocalizationProvider dateAdapter={AdapterDateFns}>
<DiscussionRoomBooking></DiscussionRoomBooking>
</LocalizationProvider>
    </PageContainer>
  )
}

export default Page