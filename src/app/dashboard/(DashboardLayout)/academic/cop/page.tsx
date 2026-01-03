"use client";
import React from "react";
import PageContainer from "@/app/components/container/PageContainer";
import ChangeOfProgrammProvider from "@/app/components/views/ChangeOfProgramm/ChangeOfProgrammProvider";
import ChangeofProgrammFirstPage from "@/app/components/views/ChangeOfProgramm/ChangeofProgrammFirstPage";

const Page = () => {
  return (
    <PageContainer title="Home Page" description="Student Dashboard">
      <ChangeOfProgrammProvider>
        <ChangeofProgrammFirstPage />
      </ChangeOfProgrammProvider>
    </PageContainer>
  );
};

export default Page;