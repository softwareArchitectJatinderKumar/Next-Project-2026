"use server"
import ProgramExitSurvey from "@/app/components/views/AcademicViews/programExitSurvey/ProgramExitSurvey";
import PageTitleAndNavigationTopBar from "@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar";
import {IconMessageReply} from "@tabler/icons-react";
const ProgramExitSurveyPage = async() => {
return(
    <div>
        <PageTitleAndNavigationTopBar icon={<IconMessageReply width={27} height={27} />} title={"Program Exit Survey"} navigationTabs={[{title:"Home",link:"/dashboard"}]}/>
        <br/>
        <ProgramExitSurvey/>
    </div>
)
}
export default ProgramExitSurveyPage;