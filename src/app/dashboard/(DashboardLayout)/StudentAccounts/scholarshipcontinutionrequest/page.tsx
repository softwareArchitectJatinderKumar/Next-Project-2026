
'use client'
import PageContainer from "@/app/components/container/PageContainer";
import ScholarshipRequest from "@/app/components/views/StudentAccounts/scholarshipcontinuationrequest/scholarshipRequest";


const page =  () => {

    return (
        <PageContainer title="LPU UMS :: Scholarship Continuation Request" description="My scholarship continuation request">

           <ScholarshipRequest />

        </PageContainer>

    )
}
export default page
