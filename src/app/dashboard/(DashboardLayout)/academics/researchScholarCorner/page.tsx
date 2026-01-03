'use server'
import ResearchScholarCorner from "@/app/components/views/AcademicViews/researchScholarCorner/ResearchScholarCorner";
import PageTitleAndNavigationTopBar from "@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar"
import { IconSchool } from "@tabler/icons-react";
const ResearchScholarCornerPage = async() => {
    return (
        <div>
            <PageTitleAndNavigationTopBar icon={<IconSchool width={27} height={27} />} title="Research Scholar Corner" navigationTabs={[{ title: "Home", link: "/dashboard" }]} />
            <br/>
            <ResearchScholarCorner/>
        </div>
    )
}
export default ResearchScholarCornerPage;