"use server"
import AcademicCalendar from "@/app/components/views/AcademicViews/academicCalendar/AcademicCalendar"
import PageTitleAndNavigationTopBar from "@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar";
import { IconCalendar } from "@tabler/icons-react";

const AcademicCalendarPage = async() => {
return (
<div><PageTitleAndNavigationTopBar icon={<IconCalendar width={27} height={27} />} title="Academic Calendar" navigationTabs={[{title:"Home",link:"/dashboard"}]}/>
    <br/>
    <AcademicCalendar/>
</div>
)
}
export default AcademicCalendarPage;