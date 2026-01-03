"use server"
import Grievance from "@/app/components/views/AcademicViews/grievance/Grievance"
import PageTitleAndNavigationTopBar from "@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar"
import { IconReceiptRupee } from "@tabler/icons-react"
const GrievancePage=async()=>{
return (
<div>
    <PageTitleAndNavigationTopBar icon={<IconReceiptRupee width={27} height={27} />} title="Grievance" navigationTabs={[{title:"Home",link:"/dashboard"}]}/>
    <br/>
    <Grievance/>
</div>
)}
export default GrievancePage;