"use server"
import AlumniFeedback from "@/app/components/views/AcademicViews/alumniFeedback/AlumniFeedback";
import PageTitleAndNavigationTopBar from "@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar";
import { IconMessageReply } from "@tabler/icons-react";
const AlumniFeedbackPage = async() => {
return (
<div><PageTitleAndNavigationTopBar icon={<IconMessageReply width={27} height={27} />} title="Feedback on Curriculum - Alumni" navigationTabs={[{title:"Home",link:"/dashboard"}]}/>
    <br/>
    <AlumniFeedback/>
</div>
)
}
export default AlumniFeedbackPage;