"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
import HostelMailAcknowledgeView from '@/app/components/views/HostelMailAcknowledge/HostelMailAcknowledgeView';
import HostelPollingRefundForm from '@/app/components/views/HostelFacilitiesCancellation/HostelFacilitiesCancellationView';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';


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
     <Breadcrumb title="Hostel Facilities Cancellation" items={BCrumb}  /> 
        <LocalizationProvider dateAdapter={AdapterDateFns}>
<HostelPollingRefundForm></HostelPollingRefundForm>
</LocalizationProvider>
    </PageContainer>
  )
}

export default Page