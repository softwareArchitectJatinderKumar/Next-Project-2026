"use client";
import { sendRequest } from "@/app/actions/phdCourseWork/GetStudentDetails";
import { CourseWorkCheckDataInterface, StudentUserInterface } from "@/app/api/interfaces/academic/phdCourseWork/interface";
import { Box, Button, Card, CardContent, FormControl, FormControlLabel, FormLabel, Grid, IconButton, MenuItem, Radio, RadioGroup, Select, Slide, Snackbar, Typography, Chip, Tooltip } from "@mui/material";
import { TransitionProps } from "@mui/material/transitions";
import React from "react";
import { SetStateAction, useEffect, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import Loading from "@/app/loading";
import UserInfo from "./UserInfo";

type StudentUser = {
    studentName: string;
    studentEmail: string;
    studentMobile: string;
    selected: string;
};

type RCourseWork = {
    courseWorkOption: string;
    approvedRemarks: string;
};

type CourseOption = {
    courseWorkDuration: string;
    option: string;
    data: string;
};

type Props = {
    user: Partial<StudentUserInterface>;
    courseWorkCheckData: Partial<CourseWorkCheckDataInterface>;
    options: CourseOption[];
    rejectedOptions: RCourseWork[];
    regNo: number;
};

type ResponseType = {
    courseWorkOption: string;
    optionUpdatedOn: string;
    isRequestForwarded: string;
    isRequestRecommended: string;
    isApproved: string;
    approvedRemarks: string;
};

export default function ChangeCourseWorkOptions({ user, options, courseWorkCheckData, rejectedOptions, regNo }: Props) {
    const [response, setResponse] = useState<CourseWorkCheckDataInterface | null>(null);
    const [change, setChange] = useState("No");
    const [course, setCourse] = useState(options?.length > 0 ? options[0].data : "");
    const [loading, setLoading] = useState(true);
    const [file, setFile] = useState<File | null>(null);

    const [snackbar, setSnackbar] = useState<{
        open: boolean;
        vertical: "top" | "bottom";
        horizontal: "left" | "center" | "right";
        message: string;
        Transition: React.ComponentType<
            TransitionProps & {
                children: React.ReactElement<any, any>;
            }
        >;
    }>({
        open: false,
        vertical: "bottom",
        horizontal: "center",
        message: "",
        Transition: Slide,
    });
    const { vertical, horizontal } = snackbar;

    useEffect(() => {
        setLoading(false)
    }, [response, course]);

    const optionLoader = (e: { target: { value: SetStateAction<string>; }; }) => {
        setChange(e.target.value);
    }

    async function handleSubmit() {
        debugger;
        if (course && course !== "") {
            const res = await sendRequest(regNo, course );
            debugger;
            setResponse(res.data);
            setLoading(false)
        } else {
            // alert("Please select an option");
            setSnackbar({
                ...snackbar,
                open: true,
                message: "Please select an option",
            });
        }
    }

    // const handleImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    //     const selectedFile = e.target.files?.[0];
    //     if (selectedFile && selectedFile.size > 2 * 1024 * 1024) {
    //         setSnackbar({
    //             ...snackbar,
    //             open: true,
    //             message: "File size must be less than 2 MB",
    //         });
    //         e.target.value = "";
    //         setFile(null);
    //     } else if (selectedFile) {
    //         try {
    //             const res = await submitImage(selectedFile);

    //             if (res.success) {
    //                 setFile(selectedFile);
    //                 setSnackbar({
    //                     ...snackbar,
    //                     open: true,
    //                     message: "File uploaded successfully!",
    //                 });
    //             } else {
    //                 setSnackbar({
    //                     ...snackbar,
    //                     open: true,
    //                     message: `Upload failed: ${res.error}`,
    //                 });
    //                 e.target.value = "";
    //                 setFile(null);
    //             }
    //         } catch (err) {
    //             setSnackbar({
    //                 ...snackbar,
    //                 open: true,
    //                 message: "Unexpected error occurred while uploading",
    //             });
    //             e.target.value = "";
    //             setFile(null);
    //         }
    //     }
    // }

    if (loading) {
        return <Loading />
    }

    return (
        <Card elevation={9} variant="outlined" sx={{ px: 5 }} >
            <CardContent>
                {response ? (
                    <>
                        <Box mt={3} px={5} textAlign="center" borderRadius="8px" p={2} bgcolor="#f9f9f9">
                            <Typography variant="h6" color="primary">
                                Your request for "{response?.courseWorkOption}" has been sent.
                            </Typography>
                            <Typography
                                color={response?.isApproved === "True" ? "success.main" : "error.main"}
                            >
                                <span style={{ color: "black" }}>Status: </span> {courseWorkCheckData?.isApproved === "True" ? "Approved" : "Pending"}
                            </Typography>
                            <Typography variant="body2">
                                Requested on: {response?.optionUpdatedOn}
                            </Typography>
                        </Box>
                    </>
                ) :
                    (
                        <>
                            {/* User Info Section */}

                            <UserInfo user={user} ta="" brd="" />

                            {/* Radio: Want to change */}
                            <Box mt={2} px={5}>
                                <FormControl>
                                    <FormLabel sx={{ color: 'black' }}>Want to change the CourseWork</FormLabel>
                                    <RadioGroup
                                        row
                                        value={change}
                                        onChange={optionLoader}
                                    >
                                        <FormControlLabel value="Yes" control={<Radio />} label="Yes" />
                                        <FormControlLabel value="No" control={<Radio />} label="No" />
                                    </RadioGroup>
                                </FormControl>
                            </Box>

                            {change === "Yes" && (
                                <>
                                    <Box mt={2} px={5}>
                                        <Typography mb={1}>Select Course Work Option</Typography>
                                        <FormControl fullWidth>
                                            <Select
                                                value={course}
                                                onChange={(e) => setCourse(e.target.value)}
                                                SelectDisplayProps={{ style: { padding: "10px" } }}
                                            >
                                                {options?.length > 0 ? (
                                                    options.filter(opt => !rejectedOptions.some(rej => rej?.courseWorkOption === opt.option)).map((item, index) => (
                                                        <MenuItem key={index} value={item.option}>
                                                            {item.data}
                                                        </MenuItem>
                                                    ))
                                                ) : (
                                                    <MenuItem value="">No options available</MenuItem>
                                                )}
                                            </Select>
                                        </FormControl>

                                        <Box mt={2} display="flex" justifyContent="center">
                                            <Button variant="contained" color="primary" onClick={handleSubmit}>
                                                Send Request
                                            </Button>
                                        </Box>
                                    </Box>

                                </>
                            )}

                            {
                                change === "Yes" && rejectedOptions && rejectedOptions.length > 0 && (
                                    <Box mt={3} px={5} borderRadius="8px" bgcolor="#f9f9f9">
                                        <Typography variant="h6">
                                            Note: Previously rejected course works are{" "}
                                            {rejectedOptions.map((item, index) => (
                                                <Tooltip key={index} title={`Reason: ${item.approvedRemarks ? item.approvedRemarks : "No Remarks"}`} followCursor>
                                                    <Chip label={item.courseWorkOption} variant="outlined" color="error" />
                                                </Tooltip>
                                            ))}
                                        </Typography>
                                    </Box>

                                )
                            }
                        </>
                    )
                }
            </CardContent>

            <Snackbar
                key={snackbar.horizontal + snackbar.vertical}
                open={snackbar.open}
                autoHideDuration={2000}
                sx={{
                    "& .MuiSnackbarContent-root": {
                        borderRadius: "6px",
                    },
                }}
                anchorOrigin={{ vertical, horizontal }}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                TransitionComponent={snackbar.Transition}
                message={
                    snackbar.open ? (
                        <Typography variant="body1" fontWeight="semibold">
                            {snackbar.message}
                        </Typography>
                    ) : undefined
                }
                action={
                    <React.Fragment>
                        <IconButton
                            aria-label="close"
                            color="inherit"
                            sx={{ p: 0.5 }}
                            size="small"
                            onClick={() =>
                                setSnackbar({ ...snackbar, open: false })
                            }
                        >
                            <CloseIcon />
                        </IconButton>
                    </React.Fragment>
                }
            />
        </Card>
    );
}