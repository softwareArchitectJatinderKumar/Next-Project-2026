"use server"
import Prethesis from "@/app/components/views/AcademicViews/prethesis/Prethesis";
import PageTitleAndNavigationTopBar from "@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar";
import {IconNotes} from "@tabler/icons-react";
const PrethesisPage = async() => {
return(
    <div>
        <PageTitleAndNavigationTopBar icon={<IconNotes width={27} height={27} />} title={"PreThesis"} navigationTabs={[{title:"Home",link:"/dashboard"}]}/>
        <br/>
        <Prethesis/>
    </div>
)
}
export default PrethesisPage;