"use server"
import Scheme from "@/app/components/views/AcademicViews/studentSchemeReport/Scheme"
import PageTitleAndNavigationTopBar from "@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar"
import { IconSchool } from "@tabler/icons-react"
const studentSchemeReportPage = async() => {
return(
<div>
<PageTitleAndNavigationTopBar icon={<IconSchool width={27} height={27} />} title="Internal Scheme Report" navigationTabs={[{title:"Home",link:"/dashboard"}]}/>    
<br/>
     <Scheme/>
</div>)
}
export default studentSchemeReportPage;