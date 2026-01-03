"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import {  LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import Breadcrumb from '../../layout/shared/breadcrumb/Breadcrumb';
import AlumniPaymentMemberships from '@/app/components/views/Alumni/AlumniMembershipFeePayment/AlumniMembershipFeePayment';

const BCrumb = [
  {
    to: "/dashboard",
    title: "Home",
  },
  {
    title: "Alumni",
  },
  

];

const Page = () => {
  return (
    <PageContainer title="Home Page" description="Student Dashboard">
     <Breadcrumb title="Alumni Fee (Membership)  Payment" items={BCrumb}  />  
     <LocalizationProvider dateAdapter={AdapterDateFns}>
<AlumniPaymentMemberships></AlumniPaymentMemberships>
</LocalizationProvider>
    </PageContainer>
  )
}

export default Page