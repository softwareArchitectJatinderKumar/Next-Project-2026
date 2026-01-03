'use client'
import PageContainer from "@/app/components/container/PageContainer";
import { Box, Button, Divider, Tab, Tabs, Typography } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import Breadcrumb from "../../layout/shared/breadcrumb/Breadcrumb";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import { useSession } from "next-auth/react";
import NewRequest from "@/app/components/views/StudentAccounts/scholarshiprequest/NewRequest";
import RequestStatus from "@/app/components/views/StudentAccounts/scholarshiprequest/RequestStatus";
import { Add, AddCard, Addchart, CircleNotifications, ShowChart } from "@mui/icons-material";
import { CommonGetAPIs } from "@/app/actions/StudentAccounts/studentrequest/commonGetAPIs";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { isAfter, isBefore, parse } from "date-fns";
import Loading from "@/app/loading";
import { IconFileText, IconReceipt2 } from "@tabler/icons-react";

const page = () => {


    const { data: session } = useSession();

    const [selectedIndex, setSelectedIndex] = useState(0);
    const [withInPeriod, setWithInPeriod] = useState<any>(false);
    const [loading, setLoading] = useState<Boolean>(true);

    const alreadyFetchPeriodRef = useRef(false);


    const [registerationNumber, setRegisterationNumber] = useState<number>(0);
    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number }[] };
    useEffect(() => {
        setRegisterationNumber(profilee.profileData[0]?.registerationNumber);
    }, [profilee])


    const handleTabChange = (_: any, newValue: number) => {

        setSelectedIndex(newValue)
    }


    const fetchScholarshipStartAndEndPeroid = async () => {
        if (alreadyFetchPeriodRef.current) return;
        setLoading(true)
        const formData = {
            VId: registerationNumber
        }

        try {
            if (!session?.user?.token) throw new Error("Session token is missing");
            const [response, response1] = await Promise.all([
                CommonGetAPIs(formData, "GetMidwayScholarshipSystemStartDate"),
                CommonGetAPIs(formData, "GetMidwayScholarshipSystemEndDate")
            ]);
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
            const decryptedData1 = decryptDataforResponse(response1?.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
            const parsedData1 = JSON.parse(decryptedData1);

            if (!Array.isArray(parsedData) && !Array.isArray(parsedData1)) throw new Error("Parsed data is not an array");
            console.log(parsedData, "and ", parsedData1);

            // checking that the current date is within the starting date and endind date
            const starting = parse(parsedData[0].PropertyValue, "yyyy-MM-dd hh:mm a", new Date());
            const ending = parse(parsedData1[0].PropertyValue, "yyyy-MM-dd hh:mm a", new Date());

            const currentDate = new Date();

            console.log(isAfter(currentDate, starting), " ", isBefore(currentDate, ending))

            if (isAfter(currentDate, starting) && isBefore(currentDate, ending)) {
                setWithInPeriod(true);
            }
            else {
                setWithInPeriod(true);
                // setWithInPeriod(false);
            }

        }
        catch (err) {

        } finally {
            setLoading(false)
            alreadyFetchPeriodRef.current = true;
        }


    }


    useEffect(() => {
        fetchScholarshipStartAndEndPeroid();
    }, [registerationNumber])

    const arr = [{ label: "New Request", component: <NewRequest registrationNumber={registerationNumber} />, icons: <Add /> }, { label: "Request Status", component: <RequestStatus registrationNumber={registerationNumber} />, icons: <ShowChart /> }]


    return (
        <PageContainer title="LPU UMS :: Scholarship Request" description="Scholarship request">
            <Breadcrumb title="Scholarship Request" items={[{ title: "Home", to: "/dashboard" }]} />

            {loading ?
                <Loading /> :
                (withInPeriod ?
                    <Box
                        sx={{ bgcolor: "background.paper", BorderRadius: 1 }}
                    >
                        {/* <Box sx={{ display: 'flex', mb: 3, gap: 2 }}>

                            {
                                arr.map((item, index) => <Button sx={{ letterSpacing: .5, borderRadius: .7, bgcolor: selectedIndex === index ? "grey.500" : "background.paper", color: selectedIndex === index ? "background.paper" : "text.primary" }} key={index} onClick={() => setSelectedIndex(index)}>{item.label}</Button>)
                            }
                        </Box> */}

                        <Tabs
                            value={selectedIndex}
                            onChange={handleTabChange}
                            indicatorColor="primary"
                            textColor="primary"
                            variant="fullWidth"


                        >
                            {arr.map((item, index) =>
                                <Tab

                                    icon={
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                            {item.icons}
                                            <Typography >{item.label}</Typography>
                                        </Box>
                                    }
                                    value={index}
                                />
                            )}
                        </Tabs>
                        <Divider sx={{ width: "100%" }} />

                        <Box
                            sx={{
                                mb: 1,
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                                bgcolor: "background.paper",
                                px: 2,
                                py: 1,
                                borderRadius: 2,
                                // minWidth: 400, // adjust as needed
                                alignSelf: "flex-end",

                            }}
                        >
                            <CircleNotifications sx={{ color: "primary.main" }} />
                            <Typography
                                variant="body2"

                                textAlign="justify"
                            >
                                Notice: Through this interface, you can submit your request to avail your Scholarship under given Scholarship Types. Your request will go through the approval process and you can track the status under 'Request Status.'
                            </Typography>
                        </Box>

                        {arr[selectedIndex].component}

                    </Box> :
                    <Box sx={{ bgcolor: "background.paper" }}>
                        <Typography variant="h3" color="error" align="center" sx={{ p: 5 }}>This Interface is not available at the moment.</Typography>

                    </Box>
                )}
        </PageContainer>
    )
}
export default page;
