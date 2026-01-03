"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import {  LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import AlumniPaymentMemberships from '@/app/components/views/Alumni/AlumniMembershipFeePayment/AlumniMembershipFeePayment';
import Breadcrumb from '../../../layout/shared/breadcrumb/Breadcrumb';
import PaymentCallbackPage from '@/app/components/views/Alumni/payment-callback/PaymentCallbackPage';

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
     <Breadcrumb title="Alumni Membership Fee Payment" items={BCrumb}  /> 
     <LocalizationProvider dateAdapter={AdapterDateFns}>
<PaymentCallbackPage></PaymentCallbackPage>
</LocalizationProvider>
    </PageContainer>
  )
}

export default Page