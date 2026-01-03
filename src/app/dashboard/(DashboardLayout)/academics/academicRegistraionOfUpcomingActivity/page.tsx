"use server"
import AcademicRegistrationOfUpcomingActivity from "@/app/components/views/AcademicViews/academicRegistraionOfUpcomingActivity/AcademicRegistrationOfUpcomingActivity";
import PageTitleAndNavigationTopBar from "@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar";
import { IconCalendar } from "@tabler/icons-react";
const AcademicRegistrationOfUpcomingActivityPage = async () => {
return (
<div><PageTitleAndNavigationTopBar icon={<IconCalendar width={27} height={27} />} title="Academic Registration Of Upcoming Activity" navigationTabs={[{title:"Home",link:"/dashboard"}]}/>
    <br/>
    <AcademicRegistrationOfUpcomingActivity/>
</div>
)
}
export default AcademicRegistrationOfUpcomingActivityPage;