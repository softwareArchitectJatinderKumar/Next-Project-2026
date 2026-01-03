"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
import PhdStudentBiometricAttendanceView from '@/app/components/views/PhdStudentBiometricAttendanceView/PhdStudentBiometricAttendanceView';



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
    <PageContainer title="Home Page" description="Academic">
     <Breadcrumb title="Phd Biometric Attendance" items={BCrumb}  /> 
<PhdStudentBiometricAttendanceView></PhdStudentBiometricAttendanceView>
    </PageContainer>
  )
}

export default Page