"use client";
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'

import CentralDakTracking from '@/app/components/views/Cms/CentralDakTracking';

const DakTrackPage = () => {
  return (
    <PageContainer title="Home Page" description="Student Dashboard">
   
    <CentralDakTracking></CentralDakTracking>
    </PageContainer>
  )
}

export default DakTrackPage