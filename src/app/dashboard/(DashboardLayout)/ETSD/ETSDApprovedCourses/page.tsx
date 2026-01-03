"use client"
import React, { useEffect } from 'react';
import PageContainer from '@/app/components/container/PageContainer';
import Breadcrumb from '../../layout/shared/breadcrumb/Breadcrumb';
//import ETSDApprovedCoursesDisplay from '@/app/components/views/ETSD/ETSDApprovedCourses/ETSDApprovedCoursesDisplay';
import ETSDApprovedCoursesShow from '@/app/components/views/ETSD/ETSDApprovedCourses/ETSDApprovedCoursesShow';
const BCrumb = [
  {
    to: "/dashboard",
    title: "Home",
  },  
  {
    title: "Approved Courses",
  },  
];
const ETSDApprovedCourses = () => {
     
  return (
    <PageContainer  title="Approved Courses"   description="this is ETSD Approved Courses " >
        {/* <Breadcrumb title="Approved Courses" items={BCrumb}  /> */}
        <ETSDApprovedCoursesShow/>
     </PageContainer>
  );
};


export default ETSDApprovedCourses;