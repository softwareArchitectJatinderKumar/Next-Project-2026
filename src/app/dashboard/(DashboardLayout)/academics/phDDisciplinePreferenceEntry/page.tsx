"use server"
import PhDDisciplinePreferenceEntry from "@/app/components/views/AcademicViews/phDDisciplinePreferenceEntry/PhDDisciplinePreferenceEntry"
import PageTitleAndNavigationTopBar from "@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar"
import { IconSchool } from "@tabler/icons-react"
const PhDDisciplinePreferenceEntryPage = async() => {
return(
<div>
<PageTitleAndNavigationTopBar icon={<IconSchool width={27} height={27} />} title="Ph.D Discipline Preference Entry" navigationTabs={[{title:"Home",link:"/dashboard"}]}/>    
<br/>
<PhDDisciplinePreferenceEntry/>
</div>)
}
export default PhDDisciplinePreferenceEntryPage;