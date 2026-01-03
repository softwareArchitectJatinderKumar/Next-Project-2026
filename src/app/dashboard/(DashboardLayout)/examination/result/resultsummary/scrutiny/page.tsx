import React from "react";
import PageContainer from "@/app/components/container/PageContainer";
import ResultTabs from "@/app/components/views/ExaminationViews/ResultView/ResultTabs";
import ScrunityOMR from "@/app/components/views/ExaminationViews/ResultView/Scrutiny/ScrunityOMR";
// Assuming it's in the same folder

const Page = () => {
  return (
    <PageContainer title="Result Summary" description="Result Summary">
      <ScrunityOMR />
      {/* bred={true} */}
    </PageContainer>
  );
};

export default Page;
