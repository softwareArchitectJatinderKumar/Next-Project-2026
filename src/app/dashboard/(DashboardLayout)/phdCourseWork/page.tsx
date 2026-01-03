"use client";

import PageContainer from "@/app/components/container/PageContainer";
import { useSession } from "next-auth/react";
import React, { useEffect, useState } from "react";
import ChangeCourseWorkOptions from "@/app/components/views/phdCourseWork/ChangeCourseWorkOptions";
import { getOptions, getStudentDetails, CourseWorkCheck } from "@/app/actions/phdCourseWork/GetStudentDetails";
import { CourseWorkCheckDataInterface } from "@/app/api/interfaces/academic/phdCourseWork/interface";
import { Box, Card, Typography } from "@mui/material";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import UploadDocumentForCourseWork from "@/app/components/views/phdCourseWork/uploadDocumentForCourseWork";
import RequestStatus from "@/app/components/views/phdCourseWork/RequestStatus";
import { useSelector } from "react-redux";
import Loading from "@/app/loading";
import UserInfo from "@/app/components/views/phdCourseWork/UserInfo";

export default function Page() {
    const profileData = useSelector((state: any) => state.profile.profileData);
    const { data: session } = useSession();

    const [user, setUser] = useState({});
    const [options, setOptions] = useState([]);
    const [rejectedOptions, setRejectedOptions] = useState<CourseWorkCheckDataInterface | null>(null);
    const [courseWorkCheckData, setCourseWorkCheckData] = useState<CourseWorkCheckDataInterface | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [regNo, setRegNo] = useState<string | null>(null);

    useEffect(() => {
        async function init() {
            // Wait for profile data to be available
            if (!profileData || profileData.length === 0) {
                setIsLoading(true);
                return;
            }

            const registrationNumber = profileData[0]?.registerationNumber;
            console.log(registrationNumber)

            if (!registrationNumber) {
                setIsLoading(true);
                return;
            }

            setRegNo(registrationNumber);

            try {
                // Fetch course work check
                const courseRes = await CourseWorkCheck(registrationNumber, "Course Work Check");
                debugger;
                if (courseRes?.data?.length > 0) {
                    setCourseWorkCheckData(courseRes.data[0]);
                }

                // Fetch student details using registration number
                const studentRes = await getStudentDetails(registrationNumber);
                debugger;
                setUser(studentRes?.data || {});

                // Fetch options and rejected ones
                const optionsRes = await getOptions(registrationNumber);
                debugger;
                setOptions(optionsRes?.data || []);

                // Fetch All send request data
                const rejectedRes = await CourseWorkCheck(registrationNumber, "All send request data");
                debugger;
                setRejectedOptions(rejectedRes?.data || null);
            } catch (err) {
                console.error("Error fetching data:", err);
            } finally {
                setIsLoading(false);
            }
        }

        init();
    }, [profileData]);

    // Show loader while waiting for profile or API data
    if (isLoading || !profileData || profileData.length === 0 || !regNo) {
        return (
            <PageContainer title="Loading..." description="Loading profile and coursework data">
                <Typography
                    variant="h6"
                    align="center"
                    sx={{ mt: 5, color: "text.secondary" }}
                >
                    <Loading />
                </Typography>
            </PageContainer>
        );
    }

    // If approved
    if (courseWorkCheckData && courseWorkCheckData?.isApproved === "True") {
        return (
            <PageContainer title="Course Work Status" description="Course Work Status for PHD">
                <Card elevation={9} variant="outlined" sx={{ px: 5, py: 3 }}>
                    
                    <Box
                        textAlign="center"
                        color="success.main"
                        borderRadius="8px"
                        p={2}
                    >
                        < RequestStatus CourseWorkStatus="True" />
                        <Typography variant="h5" color="success.main" gutterBottom>
                            Request Approved
                        </Typography>
                        <Typography variant="body1" gutterBottom>
                            Your request for "{courseWorkCheckData?.courseWorkOption}" has been approved.
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Approved on: {courseWorkCheckData?.optionUpdatedOn}
                        </Typography>
                    </Box>
                    <UserInfo user={user} ta="center" brd="8px" />
                </Card>
            </PageContainer>
        );
    }

    // If pending
    if (courseWorkCheckData && courseWorkCheckData?.isApproved === "") {
        return (
            <PageContainer title="Course Work Status" description="Course Work Status for PHD">
                <Card elevation={9} variant="outlined" sx={{ px: 5, py: 3 }}>
                    <Box
                        textAlign="center"
                        borderRadius="8px"
                        p={2}
                    >
                        < RequestStatus CourseWorkStatus="" />
                        {/* <Typography variant="body1" gutterBottom>
                            Your request for "{courseWorkCheckData?.courseWorkOption}" is under review.
                        </Typography> */}
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                            Status: Pending
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Requested on: {courseWorkCheckData?.optionUpdatedOn}
                        </Typography>
                    </Box>
                    <UserInfo user={user} ta="center" brd="8px" />
                </Card>
            </PageContainer>
        );
    }

    // If document needed
    if (
        courseWorkCheckData &&
        courseWorkCheckData?.isApproved === "False" &&
        courseWorkCheckData?.isDocumentNeeded === "True"
    ) {
        return (
            <PageContainer
                title="Document Submission Required"
                description="Document Submission Required for Course Work Option Change"
            >
                <UploadDocumentForCourseWork
                    user={user}
                    courseWorkCheckData={courseWorkCheckData}
                />
            </PageContainer>
        );
    }

    // Default: Showing change options form
    return (
        <PageContainer
            title="Change Course Work Option"
            description="Change Course Work Option for PHD"
        >
            <ChangeCourseWorkOptions
                user={user}
                options={options}
                courseWorkCheckData={courseWorkCheckData || {}}
                rejectedOptions={rejectedOptions ? [rejectedOptions] : []}
                regNo={Number(regNo)}
            />
        </PageContainer>
    );
}