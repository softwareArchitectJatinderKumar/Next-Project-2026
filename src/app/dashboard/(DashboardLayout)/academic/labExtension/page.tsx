
import PageContainer from '@/app/components/container/PageContainer'
import React from 'react'
import LabPrefrences from '@/app/components/views/LabExtensionViews/LabPrefrence';

const Page = () => {
  return (
    <PageContainer title="Home Page" description="Student Dashboard">
       <LabPrefrences/>
    </PageContainer>
  )
}

export default Page