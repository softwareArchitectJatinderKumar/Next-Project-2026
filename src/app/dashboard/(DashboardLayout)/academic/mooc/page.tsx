
import PageContainer from "@/app/components/container/PageContainer";
import React from "react";
import Mooc from "@/app/components/views/MoocViews/Mooc";
const Page = () => {
    return (
        <PageContainer title="Home Page" description="Student Dashboard">
            <Mooc />
        </PageContainer>
    );
};

export default Page;
