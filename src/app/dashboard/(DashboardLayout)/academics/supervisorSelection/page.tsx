'use server'
import SupervisorSelection from "@/app/components/views/AcademicViews/supervisorSelection/SupervisorSelection";
import PageTitleAndNavigationTopBar from "@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar";
import { IconUserSearch } from "@tabler/icons-react";
const SupervisorSelectionPage = async() => {
return(<div>
    <PageTitleAndNavigationTopBar icon={<IconUserSearch width={27} height={27} />} title="Supervisor Selection" navigationTabs={[{ title: "Home", link: "/dashboard" }]} />
    <br/>
    <SupervisorSelection/>
</div>)
}
export default SupervisorSelectionPage;