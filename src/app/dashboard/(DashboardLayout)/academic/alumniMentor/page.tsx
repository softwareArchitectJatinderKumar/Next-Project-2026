
import PageContainer from "@/app/components/container/PageContainer";
import React from "react";
import AlumniMentor from "@/app/components/views/AlumniMentorViews/AlumniMentor";
const Page = () => {
  return (
    <PageContainer title="Home Page" description="Student Dashboard">
      <AlumniMentor />
    </PageContainer>
  );
};

export default Page;