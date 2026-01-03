"use server"
import ScholarDashboard from "@/app/components/views/AcademicViews/scholarDashboard/ScholarDashboard";
import PageTitleAndNavigationTopBar from "@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar";
import { IconDeviceDesktopAnalytics } from "@tabler/icons-react";
const ScholarDashboardPage = async() => {
return (
<div><PageTitleAndNavigationTopBar icon={<IconDeviceDesktopAnalytics width={27} height={27} />} title="Scholar Dashboard" navigationTabs={[{title:"Home",link:"/dashboard"}]}/>
    <br/>
    <ScholarDashboard/>
</div>
)
}
export default ScholarDashboardPage;