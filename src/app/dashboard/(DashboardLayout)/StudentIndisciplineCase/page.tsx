"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';
import StudentIndiscipline from '@/app/components/views/StudentIndiscipline/StudentIndisciplineView';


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
     <Breadcrumb title="Student Indiscipline Case" items={BCrumb}  />  
<StudentIndiscipline></StudentIndiscipline>
    </PageContainer>
  )
}

export default Page