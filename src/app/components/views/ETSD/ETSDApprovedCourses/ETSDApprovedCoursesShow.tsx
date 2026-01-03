"use client";
import React, {
    useState,
    useEffect,
    useRef,
    useCallback,
    useMemo,
} from "react";
import {
    Box, Card, Typography, Grid, TextField, TablePagination, Button,
    InputAdornment,
    useMediaQuery,
    useTheme,
    Pagination,
    Tabs,
    Tab,
    Snackbar,
    Alert
} from '@mui/material';
import SearchIcon from "@mui/icons-material/Search";
import ChildCard from "@/app/components/shared/ChildCard";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import { EtsdCourse } from "@/app/api/interfaces/etsd/EtsdCourse.interface";
import EtsdAviCourse from "./EtsdAviCourse";
import EtsdOptedCo from "./EtsdOptedCo";
import { getApprovedCourses, getOptedCourses, PostApprovedCourses } from "@/app/actions/ETSDActions/ETSDCoursesAction";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { decryptDataforResponse, encryptData } from '@/app/api/services/auth/Encrptdecrpt';
const BCrumb = [
    {
        to: "/dashboard",
        title: "Home"

    },
    {
        title: " ETSD Approved/Opted Courses",
    },
];


const ETSDApprovedCoursesShow = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));
    const [data, setData] = useState([]);
    const [rows, setRows] = useState<any[]>([]);
    const isDataFetched = useRef(false);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    // const { data: session } = useSession();
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [parsedData, setParsedData] = useState<any[]>([]);
    const [activeTab, setActiveTab] = useState("registered");
    const [optedcourses, setOptedcourses] = useState<EtsdCourse[]>([])
    const { data: session } = useSession();
    const router = useRouter();
    const [alertInfo, setAlertInfo] = useState<{ show: boolean, message: string, severity: 'success' | 'error' }>({
        show: false,
        message: '',
        severity: 'success'
    });


    useEffect(() => {
        const fetchETSDCourses = async () => {
            if (isDataFetched.current) return;
            // const data: EtsdCourse[] = await getApprovedCourses()
            if (!session?.user?.token) {
                //router.replace('https://ums.lpu.in/lpuums/');
                throw new Error("Token is undefined");
            }
            else {
                const payload = {
                    "routeKey": "academic.ETSDApprovedCourses",
                    "method": "Post",
                    "body": {

                    },
                    "IsFormData": false
                }
                if (!session?.user?.token) {
                    throw new Error("Token is undefined");
                }
                else {
                    let splitValue = session.user.token.split("NEXT2121ANG");
                    //  const credentialsJson = JSON.stringify(formfields);
                    const credentialsJson = JSON.stringify(payload);

                    // Encrypt the data
                    const { Data } = encryptData(credentialsJson, splitValue[1]);
                    const response = await getApprovedCourses(Data);
                    debugger
                    //  console.log('Response is', response);
                    if (response.status === "success") {
                        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                        const decryptedData = decryptDataforResponse(
                            response.ApiData,
                            splitValue[1]
                        );
                        const parsedData = JSON.parse(decryptedData);
                        //console.log('Parsed Data is', parsedData);

                        //console.log('Approved Data is', JSON.stringify(parsedData));
                        setRows(parsedData);
                        setParsedData(parsedData);
                    }
                }
            }
            //                                   const responses = await getOptedCourses();
            //         if (responses.status === "success") {
            //                                   const splitValue1 = String(session?.user?.token).split("NEXT2121ANG");
            //                                  const decryptedData = decryptDataforResponse(
            //                                    responses.ApiData,
            //                                    splitValue1[1]
            //                                  );
            //                                  const parsedDataa = JSON.parse(decryptedData);
            //                                    console.log('Opted Data is',JSON.stringify(parsedData));
            //         setOptedcourses(parsedDataa);
            //         setLoading(false);
            //         isDataFetched.current = true;

            // };
        }
        const fetchETSDOptedCourses = async () => {
            if (isDataFetched.current) return;
            debugger;
            if (!session?.user?.token) {
                throw new Error("Token is undefined");
            }
            else {
                const payload = {
                    "routeKey": "academic.ETSDOptedCourses",
                    "method": "Post",
                    "body": {

                    },
                    "IsFormData": false
                }
                if (!session?.user?.token) {
                    throw new Error("Token is undefined");
                }
                else {

                    let splitValue = session.user.token.split("NEXT2121ANG");

                    const credentialsJson = JSON.stringify(payload);

                    // Encrypt the data
                    const { Data } = encryptData(credentialsJson, splitValue[1]);
                    const responses = await getOptedCourses(Data);
                    //  console.log(responses);
                    if (responses.status === "success") {
                        const splitValue1 = String(session?.user?.token).split("NEXT2121ANG");
                        const decryptedData = decryptDataforResponse(
                            responses.ApiData,
                            splitValue1[1]
                        );
                        const parsedDataa = JSON.parse(decryptedData);
                        // console.log('Opted Data is', JSON.stringify(parsedData));
                        setOptedcourses(parsedDataa);
                        setLoading(false);
                        isDataFetched.current = true;
                    }
                };
            }
        }
        if (session?.user?.token) {
            fetchETSDCourses();
            fetchETSDOptedCourses();
        }
    }, [session]);



    //Page event
    const handleChangePage = (event: any, newPage: any) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event: any) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };
    //search box filter
    const filteredRows = useMemo(() => {
        if (!rows.length) return [];

        return rows.filter((row) => {
            const searchText = search.toLowerCase().trim();

            const matchesSearch = Object.values(row).some((value) =>
                value ? String(value).toLowerCase().includes(searchText) : false
            );


            return matchesSearch;
        });
    }, [rows, search]);

    useEffect(() => {
        setPage(0);

        setRows(parsedData);
    }, [search, parsedData]);



    const [gotoPage, setGotoPage] = useState("");
    const handleGotoPage = () => {
        let newPage = parseInt(gotoPage, 10) - 1;
        if (
            newPage >= 0 &&
            newPage < Math.ceil(filteredRows.length / rowsPerPage)
        ) {
            setPage(newPage);
        } else {
            setPage(0);
        }
    };




    const handleRegister = useCallback(async (ETSDID: number, CourseID: number) => {
        try {


            const payload = {
                "routeKey": "academic.ETSDRegCourses",
                "method": "Post",
                "body": {
                    "ETSDNewRegID": ETSDID,
                    "CourseID": CourseID
                },
                "IsFormData": false
            }
            //  console.log('Payload is', JSON.stringify(payload));
            if (!session?.user?.token) {
                throw new Error("Token is undefined");
            }
            let splitValue = session.user.token.split("NEXT2121ANG");
            //  const credentialsJson = JSON.stringify(formfields);
            const credentialsJson = JSON.stringify(payload);

            // Encrypt the data
            const { Data } = encryptData(credentialsJson, splitValue[1]);
            // console.log('Payload is',JSON.stringify(payload));






            //  const response = await PostApprovedCourses(ETSDID.toString(), CourseID.toString());
            const response = await PostApprovedCourses(Data);
            console.log('Response is', response);
            if (response.status === "success") {
                const splitValue1 = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(
                    response.ApiData,
                    splitValue1[1]
                );
                const parsedData = JSON.parse(decryptedData);
                console.log('Parsed Data is', parsedData);
                debugger;
                // Update the state to remove the registered course from the list                    
                let cuRow = rows.find((row) => row.ETSDID === ETSDID);
                setOptedcourses((prevData) => [...prevData, cuRow]);

                setParsedData((prevData) => prevData.filter((item) => item.ETSDID !== ETSDID));
                setRows((prevData) => prevData.filter((item) => item.ETSDID !== ETSDID));

                setAlertInfo({
                    show: true,
                    message: 'Course registered successfully!',
                    severity: 'success'
                });
                setTimeout(() => {
                    router.refresh();
                }, 1500);
            } else {
                setAlertInfo({
                    show: true,
                    message: 'Failed to register course. Please try again.',
                    severity: 'error'
                });
            }

            // Hide alert after 3 seconds
            setTimeout(() => {
                setAlertInfo(prev => ({ ...prev, show: false }));
            }, 3000);
        } catch (error) {
            setAlertInfo({
                show: true,
                message: 'An error occurred. Please try again later.',
                severity: 'error'
            });

            setTimeout(() => {
                setAlertInfo(prev => ({ ...prev, show: false }));
            }, 3000);
        }
    }, [rows]);

    return (
        <>
            <Breadcrumb title="Approved / Opted Courses" items={BCrumb} />
            <Snackbar
                open={alertInfo.show}
                autoHideDuration={3000}
                onClose={() => setAlertInfo(prev => ({ ...prev, show: false }))}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                <Alert
                    severity={alertInfo.severity}
                    variant="filled"
                    onClose={() => setAlertInfo(prev => ({ ...prev, show: false }))}
                >
                    {alertInfo.message}
                </Alert>
            </Snackbar>
            <Card>
                <Box sx={{ p: { xs: 2, md: 3 } }}>
                    <Box mb={3}>
                        <ChildCard>
                            <Box sx={{ width: '100%' }}>
                                <Tabs
                                    value={activeTab}
                                    onChange={(e, newValue) => setActiveTab(newValue)}
                                    aria-label="course tabs"
                                    textColor="primary"
                                    indicatorColor="primary"
                                    variant="fullWidth"
                                    sx={{
                                        '& .MuiTab-root': {
                                            textTransform: 'none',
                                            minWidth: { xs: '50%', sm: 0 },
                                            fontSize: { xs: '0.875rem', sm: '1rem' },
                                            fontWeight: 'medium',
                                            flex: 1
                                        }
                                    }}
                                >
                                    <Tab
                                        label="Registered Courses"
                                        value="registered"
                                        sx={{ py: 1 }}
                                    />
                                    <Tab
                                        label="Opted Courses"
                                        value="opted"
                                        sx={{ py: 1 }}
                                    />
                                </Tabs>
                            </Box>
                        </ChildCard>
                    </Box>

                    <Box>
                        <Typography variant="h6" mb={3}>
                            {activeTab === "registered" ? "Approved Courses Available for Registration" : "Opted Courses"}
                        </Typography>

                        {/* Search field */}
                        {activeTab === "registered" && (<Grid container justifyContent={{ xs: "center", md: "flex-end" }} marginBottom={2}>
                            <TextField
                                label="Search"
                                variant="outlined"
                                sx={{ width: { xs: '100%', md: 300 }, mb: 2 }}
                                value={search}
                                onChange={(e) => setSearch(e.target.value.trim())}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <SearchIcon />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Grid>)}

                        {activeTab === "registered" && (<EtsdAviCourse page={page} rowsPerPage={rowsPerPage} filteredRows={filteredRows} handleRegister={handleRegister} />)}
                        {activeTab === "opted" && (<EtsdOptedCo filteredRows={optedcourses} />)}
                        {activeTab === "registered" && (<Box>
                            {/* Records display */}
                            <Grid container justifyContent="flex-start" my={2}>
                                <Typography variant="body2">
                                    Showing:{" "}
                                    {filteredRows.length === 0 ? 0 : page * rowsPerPage + 1} -{" "}
                                    {Math.min((page + 1) * rowsPerPage, filteredRows.length)}{" "}
                                    of {filteredRows.length} Records
                                </Typography>
                            </Grid>

                            {/* Pagination */}
                            <Grid container spacing={2} alignItems="center">
                                {/* Row per page selector and pagination for desktop */}
                                {!isMobile && (
                                    <>
                                        <Grid >
                                            <TablePagination
                                                component="div"
                                                count={filteredRows.length}
                                                page={page}
                                                onPageChange={handleChangePage}
                                                rowsPerPage={rowsPerPage}
                                                onRowsPerPageChange={handleChangeRowsPerPage}
                                                rowsPerPageOptions={[5, 10, 15, 20]}
                                            />
                                        </Grid>

                                        <Grid >
                                            <Box display="flex" justifyContent="flex-end" alignItems="center">
                                                <TextField
                                                    label="Go to Page"
                                                    variant="outlined"
                                                    size="small"
                                                    value={gotoPage}
                                                    onChange={(e) => setGotoPage(e.target.value.trim())}
                                                    type="number"
                                                    inputProps={{
                                                        min: 1,
                                                        max: Math.ceil(filteredRows.length / rowsPerPage),
                                                    }}
                                                    sx={{ width: 100, mr: 1 }}
                                                />
                                                <Button
                                                    variant="contained"
                                                    size="small"
                                                    onClick={handleGotoPage}
                                                >
                                                    Go
                                                </Button>
                                            </Box>
                                        </Grid>
                                    </>
                                )}

                                {/* Pagination for both desktop and mobile */}
                                {isMobile && (<Grid>
                                    <Box display="flex" justifyContent="center" mt={2}>
                                        <Pagination
                                            count={Math.ceil(filteredRows.length / rowsPerPage)}
                                            page={page + 1}
                                            onChange={(event, value) => setPage(value - 1)}
                                            color="primary"
                                            size={isMobile ? "small" : "medium"}
                                            showFirstButton
                                            showLastButton
                                        />
                                    </Box>
                                </Grid>)}
                            </Grid>
                        </Box>)}
                    </Box>
                </Box>
            </Card>
        </>
    );

}

export default ETSDApprovedCoursesShow