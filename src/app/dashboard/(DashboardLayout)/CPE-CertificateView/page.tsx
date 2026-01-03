"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
import CPECertificateView from '@/app/components/views/CPECertificateView/CPECertificateView';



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
     <Breadcrumb title="CPE-Student Certificates" items={BCrumb}  /> 
<CPECertificateView></CPECertificateView>
    </PageContainer>
  )
}

export default Page