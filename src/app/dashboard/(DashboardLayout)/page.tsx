
import PageContainer from "@/app/components/container/PageContainer";
import MainHomepage from "@/app/components/views/HomePageViews/MainHomepage";


const SamplePage = async() => {
  return (
    <PageContainer title="Home Page" description="Student Dashboard">
      <MainHomepage/>
    </PageContainer>
  );
};

export default SamplePage;

// import { redirect } from "next/navigation";

// const SamplePage = () => {
//   redirect("https://ums.lpu.in/lpuums/StudentDashboard.aspx");
// };

// export default SamplePage;