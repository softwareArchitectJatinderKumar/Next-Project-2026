"use client";
import React from "react";
import PageContainer from "@/app/components/container/PageContainer";
import PaymentSummaryCop from "@/app/components/views/ChangeOfProgrammSummary/PaymentSummaryCop";


const Page = () => {
  return (
    <PageContainer title="Home Page" description="Student Dashboard">
      <PaymentSummaryCop/>
    </PageContainer>
  );
};

export default Page;