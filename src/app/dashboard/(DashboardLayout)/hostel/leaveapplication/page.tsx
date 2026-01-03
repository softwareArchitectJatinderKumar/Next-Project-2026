"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import HostelLeaveApplication from '@/app/components/views/HostelViews/HostelLeaveApplication/HostelLeaveApplication';

const Page = () => {
    return (
        <PageContainer title="Home Page" description="Student Dashboard">
            <HostelLeaveApplication></HostelLeaveApplication>
        </PageContainer>
    )
}

export default Page