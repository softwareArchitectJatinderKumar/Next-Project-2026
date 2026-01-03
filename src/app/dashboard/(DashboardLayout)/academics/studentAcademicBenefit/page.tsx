'use server'
import React from 'react';
import {IconUserSquareRounded } from "@tabler/icons-react";
import PageTitleAndNavigationTopBar from '@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar';
import StudentAcademicBenefit from '@/app/components/views/AcademicViews/studentAcademicBenefit/StudentAcademicBenefit';
const StudentAcademicBenefitPage:React.FC=async()=>{
  return (<div>
  <PageTitleAndNavigationTopBar icon={<IconUserSquareRounded width={27} height={27} />} title="Student Academic Benefit" navigationTabs={[{title:"Home",link:"/dashboard"}]}/>
  <StudentAcademicBenefit/>
  </div>);
}
export default StudentAcademicBenefitPage;