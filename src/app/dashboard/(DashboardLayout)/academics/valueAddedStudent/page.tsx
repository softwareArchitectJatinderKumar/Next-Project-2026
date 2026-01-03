'use server'

import PageTitleAndNavigationTopBar from "@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar";
import ValueAddedStudent from "@/app/components/views/AcademicViews/valueAddedStudent/ValueAddedStudent";
import { IconCertificate } from "@tabler/icons-react";

const ValueAddedStudentPage = async()=>{
    return (
        <div>
     <PageTitleAndNavigationTopBar icon={<IconCertificate width={27} height={27} />} title="  Value Added Course Certificate" navigationTabs={[{ title: "Home", link: "/dashboard" }]} />
     <br/>
    <ValueAddedStudent />
 </div>
    )

}
export  default ValueAddedStudentPage;