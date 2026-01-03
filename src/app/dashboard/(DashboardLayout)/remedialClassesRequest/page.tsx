"use client";

import React, { useEffect, useState } from "react";
import PageContainer from "@/app/components/container/PageContainer";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import RemedialClassesRequest from "@/app/components/views/RemedialClassesRequestViews/RemedialClassesRequest";

const Page = () => {
    const [BCrumb, setBCrumb] = useState<{ to?: string; title: string }[]>([
        {
            to: "/dashboard",
            title: "Home",
        },
    ]);
    const [title, setTitle] = useState<string>();

    useEffect(() => {
        if (title)
            setBCrumb([
                ...BCrumb,
                {
                    title: title,
                },
            ]);
    }, [title]);
    return (
        <PageContainer
            title={title ? title : "Remedial Classes "}
            description="Remedial Classes Request"
        >
            {title ? <Breadcrumb title={title} items={BCrumb} /> : null}
            <RemedialClassesRequest setTitle={setTitle} />
        </PageContainer>
    );
};

export default Page;
