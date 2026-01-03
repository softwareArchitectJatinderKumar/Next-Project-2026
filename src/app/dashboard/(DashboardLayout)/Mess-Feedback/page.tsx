"use client";
import PageContainer from '@/app/components/container/PageContainer'
import MessFoodFeedback from '@/app/components/views/MessFeedback/MessFeedbackView';

import React from 'react'


const Page = () => {
  return (
    <PageContainer title="Home Page" description="Student Dashboard">
<MessFoodFeedback></MessFoodFeedback> 
    </PageContainer>
  )
}

export default Page 