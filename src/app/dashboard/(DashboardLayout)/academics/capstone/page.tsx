'use server'
import React from 'react';
import GroupFormulation from '@/app/components/views/AcademicViews/capstone/GroupFormulation/GroupFormulation';
import SeeSupervisor from '@/app/components/views/AcademicViews/capstone/SeeSupervisor/SeeSupervisor';
import {IconUsersGroup,IconUserStar,IconFileText,IconSchool } from "@tabler/icons-react";
import IPRPublication from '@/app/components/views/AcademicViews/capstone/IPRPublication/IPRPublication';
import PageSustainedTabs from '@/app/components/views/AcademicViews/Templates/PageSustainedTabs';
import CardContainer from '@/app/components/views/AcademicViews/Templates/CardContainer';
import PageTitleAndNavigationTopBar from '@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar';
const Capstone:React.FC=async()=>{
  const tabs = [
    {
      value: "Group Formulation",
      icon: <IconUsersGroup width={20} height={20} />,
      label: "Group Formulation",
      disabled: false,
    },
    {
      value: "See Supervisor",
      icon: <IconUserStar width={20} height={20} />,
      label: "See Supervisor",
      disabled: false,
    },
    {
      value: "IPR Publication",
      icon: <IconFileText width={20} height={20} />,
      label: "IPR Publication",
      disabled: false,
    }
  ];
  return (<div>
    <PageTitleAndNavigationTopBar  icon={<IconSchool width={27} height={27} />} title="Capstone/Dissertation Group & Supervisor Info" navigationTabs={[{title:"Home",link:"/dashboard"}]}/>
    <br/>
  <CardContainer><PageSustainedTabs tabs={tabs} components={[<GroupFormulation/>,<SeeSupervisor/>,<IPRPublication/>]}/></CardContainer>
  </div>);
}
export default Capstone;