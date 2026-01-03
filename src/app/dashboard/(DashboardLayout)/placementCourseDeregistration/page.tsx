import PageContainer from "@/app/components/container/PageContainer";
import PlacementCourseDeregistration from "@/app/components/views/placementCourseDeregistration/placementCourseDeregistration";
const Page = () => {

  return (
    <PageContainer
      title="Placement Course Deregistration"
      description="This is the placement deregistration form for students"
    >
      <PlacementCourseDeregistration />
    </PageContainer>
  );
};

export default Page;
