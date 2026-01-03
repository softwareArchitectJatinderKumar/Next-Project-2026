'use server'
import React from 'react';
import { IconDoorExit } from "@tabler/icons-react";
import PageTitleAndNavigationTopBar from '@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar';
import MainPage from '@/app/components/views/AcademicViews/dutyLeave/MainPage';
const DutyLeavePage:React.FC=async()=>{
  return (<div>
    <PageTitleAndNavigationTopBar icon={<IconDoorExit width={27} height={27} />} title="Duty Leave" navigationTabs={[{title:"Home",link:"/dashboard"}]}/>
    <br/>
    <MainPage/>
  </div>
);
}
export default DutyLeavePage;