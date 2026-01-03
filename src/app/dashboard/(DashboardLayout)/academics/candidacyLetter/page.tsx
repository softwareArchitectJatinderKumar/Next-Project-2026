'use server'
import CandidacyLetter from "@/app/components/views/AcademicViews/candidacyLetter/CandidacyLetter";
import PageTitleAndNavigationTopBar from "@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar";
import { IconFileText } from "@tabler/icons-react";
const CandidacyLetterPage = async() => {
return (
    <div>
        <PageTitleAndNavigationTopBar icon={<IconFileText width={27} height={27} />} title="Candidacy Letter" navigationTabs={[{ title: "Home", link: "/dashboard" }]} />
        <br/>
        <CandidacyLetter/>
    </div>
)
}
export default CandidacyLetterPage;