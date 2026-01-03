"use server"
import RecomandationStatus from "@/app/components/views/AcademicViews/studentRevenueIdea/Recomandation/RecomandationStatus";
import StudentRevenueIdea from "@/app/components/views/AcademicViews/studentRevenueIdea/StudentIdea/StudentRevenueIdea";
import CardContainer from "@/app/components/views/AcademicViews/Templates/CardContainer";
import PageSustainedTabs from "@/app/components/views/AcademicViews/Templates/PageSustainedTabs";
import PageTitleAndNavigationTopBar from "@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar";
import { IconUserSearch, IconUsersGroup, IconUserStar } from "@tabler/icons-react";

const StudentRevenueIdeaPage = async()=>{
      const tabs = [
        {
          value: "Student Centric Revenue",
          icon: <IconUsersGroup width={20} height={20} />,
          label: "Student Centric Revenue",
          disabled: false,
        },
        {
          value: "Recommendation Status",
          icon: <IconUserStar width={20} height={20} />,
          label: "Recommendation Status",
          disabled: false,
        }
      ];
    return (
       <><PageTitleAndNavigationTopBar icon={<IconUserSearch width={27} height={27} />} title="Student Centric Revenue Idea" navigationTabs={[{ title: "Home", link: "/dashboard" }]} />
       <br />
      <CardContainer><PageSustainedTabs tabs={tabs} components={[<StudentRevenueIdea/>,<RecomandationStatus/>]}/></CardContainer>
       </>
    )
}
export default StudentRevenueIdeaPage;