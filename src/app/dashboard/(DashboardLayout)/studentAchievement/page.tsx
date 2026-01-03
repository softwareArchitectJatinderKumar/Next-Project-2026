"use client"
import React, { useEffect } from 'react';
import PageContainer from '@/app/components/container/PageContainer'; 
import AchievementCards from '@/app/components/views/StudentAchievementViews/StudentAchievement';
import Breadcrumb from '../layout/shared/breadcrumb/Breadcrumb';

 
const BCrumb = [
    {
        to: "/dashboard",
        title: "Home",
    },
    {
        title: "Student Achievement Participation",
    },
];
const studentAchievement = () => {

    return (
        <PageContainer title="Student Achievement Participation" description="this is Student Achievement Participation" >
            <Breadcrumb title="Student Achievement Participation" items={BCrumb} />
            <AchievementCards />
        </PageContainer>
    );
};


export default studentAchievement;