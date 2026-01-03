"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import StudentRfid from '@/app/components/views/studentRfidLogs/StudentRfid';

const Page = () => {
    return (
        <PageContainer title="Home Page" description="Student Dashboard">
          
            <StudentRfid></StudentRfid>
        </PageContainer>
    )
}

export default Page