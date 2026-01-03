"use server";
import AnnualCalendarDetails from "@/app/components/views/AcademicViews/academicCalendarDetails/AnnualCalendarDetails";
import CardContainer from "@/app/components/views/AcademicViews/Templates/CardContainer";
import PageSustainedTabs from "@/app/components/views/AcademicViews/Templates/PageSustainedTabs";
import PageTitleAndNavigationTopBar from "@/app/components/views/AcademicViews/Templates/PageTitleAndNavigationTopBar";
import {
  IconCalendar,
  IconCalendarStats,
  IconCalendarMonth,
  IconBook2,
} from "@tabler/icons-react";
const PDFfileCalendarPage = async() => {
  const tabs = [
    {
      value: "Annual",
      icon: <IconCalendarStats width={20} height={20} />,
      label: "Annual",
      disabled: false,
    },
    {
      value: "Term-I 2025-26",
      icon: <IconCalendarMonth width={20} height={20} />,
      label: "Term-I 2025-26",
      disabled: false,
    },
    {
      value: "Modular",
      icon: <IconBook2 width={20} height={20} />,
      label: "Modular",
      disabled: false,
    },
  ];
  return (
    <>
      <PageTitleAndNavigationTopBar
        icon={<IconCalendar width={27} height={27} />}
        title="Academic Calendar"
        navigationTabs={[{ title: "Home", link: "/dashboard" }]}
      />
      <br />
      <CardContainer>
        <PageSustainedTabs
          tabs={tabs}
          components={[
            <AnnualCalendarDetails Category="Annual" />,
            <AnnualCalendarDetails Category="Term-I 2025-26" />,
            <AnnualCalendarDetails Category="Modular" />,
          ]}
        />
      </CardContainer>
    </>
  );
};
export default PDFfileCalendarPage;
