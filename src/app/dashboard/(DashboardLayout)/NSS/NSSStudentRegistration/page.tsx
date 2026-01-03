"use client"
import React, { useEffect } from 'react';
import PageContainer from '@/app/components/container/PageContainer';
import Breadcrumb from '../../layout/shared/breadcrumb/Breadcrumb';
import NSSStudentRegistrationForm from '@/app/components/views/NSSViews/NSSStudentRegistrationForm';

const BCrumb = [
  {
    to: "/dashboard",
    title: "Home",
  },
  
  {
    title: "NSS Student Registration",
  },  
];
const NSSStudentRegistration = () => {
     
  return (
    <PageContainer  title="NSS Student Registration Form"   description="this is NSS Student Registration" >
        <Breadcrumb title="NSS Student Registration" items={BCrumb}  />
        <NSSStudentRegistrationForm/>
     </PageContainer>
  );
};


export default NSSStudentRegistration;