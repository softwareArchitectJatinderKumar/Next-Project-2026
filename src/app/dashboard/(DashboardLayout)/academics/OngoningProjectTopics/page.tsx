
import OngoningProjectTopics from "@/app/components/views/AcademicViews/OngoningProjectTopics/OngoningProjectTopics";
import PageTitleAndNavigationTopBar from "@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar";
import { IconListDetails } from "@tabler/icons-react";

const OngoningProjectTopicsPage = async() => {
  return (
    <div>
      <PageTitleAndNavigationTopBar
        icon={<IconListDetails    width={27} height={27} />}
        title="Ongoing Project Topics"
        navigationTabs={[{ title: "Home", link: "/dashboard" }]}
      />
      <br />
      <OngoningProjectTopics />
    </div>
  );
};
export default OngoningProjectTopicsPage;
