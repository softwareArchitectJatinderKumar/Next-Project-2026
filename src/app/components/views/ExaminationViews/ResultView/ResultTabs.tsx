"use client";

import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import {
  IconCalendarStats,
  IconReport,
  IconReportAnalytics,
} from "@tabler/icons-react";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import BlankCard from "@/app/components/shared/BlankCard";
import TabPanel from "@mui/lab/TabPanel";
import TabContext from "@mui/lab/TabContext";

import StudentGradeView from "./StudentGradeView";
import StuMarksView from "./StuMarksView";
import StuTGPAView from "./StuTGPA&AvgView";
import { getStudentGradeCountAction } from "@/app/actions/examination/student result/getstudentgardecountAction";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";
import { getStudentGradeDetailsAction } from "@/app/actions/examination/student result/getstudentgradedetailsAction";
import { getStudentDefaulterStatusAction } from "@/app/actions/examination/student result/getstudentdefaulterstatusAction";

import { StudentDefaulterStatus } from "@/app/api/interfaces/Examination/stutgpasummary";

import StudentDefaulter from "./StudentDefaulter";
import Loading from "@/app/loading";
// import NotificationHelloBar from "./popUp/NotificationHelloBar";

interface Props {
  bred: boolean;
}

const ResultTabs = ({ bred }: Props) => {
  const [value, setValue] = React.useState("0"); // Default to first tab
  const [grade, setGrade] = React.useState<any>(null);
  const { data: session } = useSession();
  const [coursewiseGrade, setCoursewiseGrade] = React.useState<any>([]);
  const [filterGrade, setFilterGrade] = React.useState<any>([]);
  // const [expanded, setExpanded] = React.useState<string[]>([]);
  const [isGradeDataAvailable, setIsGradeDataAvailable] = React.useState(true);
  const [isLoading, setIsLoading] = React.useState(true);

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  const ProfileTabs = [
    {
      label: "Statistical Analysis",
      icon: <IconCalendarStats size={25} />,
      component: StuTGPAView,
      hide: !isGradeDataAvailable,
    },
    {
      label: "Marks",
      icon: <IconReport size={25} />,
      component: StuMarksView,
      hide: false, // Always visible
    },
    {
      label: "Grades",
      icon: <IconReportAnalytics size={25} />,
      component: StudentGradeView,
      hide: !isGradeDataAvailable,
    },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res1 = await getStudentGradeCountAction();
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const dec1 = decryptDataforResponse(res1.ApiData, splitValue[1]);
        const parsed1 = JSON.parse(dec1);

        const res2 = await getStudentGradeDetailsAction();
        const dec2 = decryptDataforResponse(res2.ApiData, splitValue[1]);
        const parsed2 = JSON.parse(dec2);

        setGrade(parsed1);
        const safeParsed2 = Array.isArray(parsed2)
          ? parsed2.map((item: any) => ({
              ...item,

              // Top level safety
              Courses: Array.isArray(item?.Courses) ? item.Courses : [],
              Subjects: Array.isArray(item?.Subjects) ? item.Subjects : [],
              ExamTypes: Array.isArray(item?.ExamTypes) ? item.ExamTypes : [],
              GradeDetails: Array.isArray(item?.GradeDetails)
                ? item.GradeDetails
                : [],

              // Count fields safety
              CoursesCount: item?.Courses?.length ?? 0,

              // Nested safety inside Courses
              CoursesSafe: (item?.Courses ?? []).map((c: any) => ({
                ...c,
                Assessments: Array.isArray(c?.Assessments) ? c.Assessments : [],
                Components: Array.isArray(c?.Components) ? c.Components : [],
              })),
            }))
          : [];

        setCoursewiseGrade(safeParsed2);
        setFilterGrade(safeParsed2);

        // If both empty → hide grades + stats
        if (
          (!parsed1 || parsed1.length === 0) &&
          (!parsed2 || parsed2.length === 0)
        ) {
          setIsGradeDataAvailable(false);
        }
      } catch (error) {
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [session]);
  const [studentDefaulter, setStudentDefaulter] = useState<
    StudentDefaulterStatus[] | null
  >(null);

  const [defaulterLoaded, setDefaulterLoaded] = useState(false);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.user?.token) return;

    const fetchStudentDefaulterStatus = async () => {
      try {
        setLoading(true);

        const res = await getStudentDefaulterStatusAction();
        let splitValue = String(session.user.token).split("NEXT2121ANG");
        const decData = decryptDataforResponse(res.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decData);

        setStudentDefaulter(Array.isArray(parsedData) ? parsedData : []);
      } catch (error) {
        console.error("Error fetching student defaulter status:", error);
        setStudentDefaulter([]);
      } finally {
        setLoading(false);
        setDefaulterLoaded(true);
      }
    };

    fetchStudentDefaulterStatus();
  }, [session?.user?.token]);

  const BCrumb = [
    { to: "/dashboard", title: "Home" },
    { title: "Result Summary" },
  ];

  return (
    <>
      {bred && <Breadcrumb title="Result Summary" items={BCrumb} />}
      {/* <NotificationHelloBar notifications={sampleNotifications} /> */}

      <BlankCard>
        <Box mt={1} mb={8}>
          {!defaulterLoaded || loading ? (
            <Box display="flex" justifyContent="center" p={3}>
              <Loading />
            </Box>
          ) : studentDefaulter && studentDefaulter.length > 0 ? (
            <StudentDefaulter Defaulter={studentDefaulter} />
          ) : (
            <TabContext value={value}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                sx={{ maxWidth: { xs: 320, sm: "100%" } }}
              >
                <Tabs
                  value={value}
                  onChange={handleChange}
                  variant="scrollable"
                  allowScrollButtonsMobile
                >
                  {ProfileTabs.filter((t) => !t.hide).map((tab, index) => (
                    <Tab
                      key={tab.label}
                      icon={tab.icon}
                      iconPosition="start"
                      label={tab.label}
                      value={index.toString()}
                      sx={{ minHeight: "50px" }}
                    />
                  ))}
                </Tabs>
              </Box>
              {ProfileTabs.filter((t) => !t.hide).map((tab, index) => (
                <TabPanel key={index} value={index.toString()}>
                  <tab.component />
                </TabPanel>
              ))}
            </TabContext>
          )}
        </Box>
      </BlankCard>
    </>
  );
};

export default ResultTabs;
