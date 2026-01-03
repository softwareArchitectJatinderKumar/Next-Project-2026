"use client";

import { saveRemedialClassData } from "@/app/actions/RemedialClassRequestAction/saveRemedialClassData";
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CardHeader,
    Checkbox,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Divider,
    IconButton,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
type DataType = {
    alert: {
        isAllowed: boolean;
        heading: string;
        instruction: string;
        alert: string;
    };
    course: {
        courseCode: string;
        courseName: string;
        editable: boolean;
        saved: boolean;
    }[];
};

type CourseType = {
    courseCode: string;
    courseName: string;
    editable: boolean;
    saved: boolean;
    checked: boolean;
};
const CourseList = ({
    data,
    setProgress,
    fetchData,
}: {
    data: DataType;
    setProgress: (param: { loading: boolean; error: boolean }) => void;
    fetchData: () => Promise<{ loading: boolean; error: boolean; }>;
}) => {
    const [courseData, setCourseData] = useState<CourseType[]>();
    const [infoAlert, setInfoAlert] = useState<boolean>(false);
    const router = useRouter();
    const [dialogState, setDialogState] = useState<{
        type: "info" | "success";
        message: string;
        index?: number;
    }>();
    useEffect(() => {
        if (data?.course)
            setCourseData(
                data.course.map((item) => ({
                    ...item,
                    checked: item.saved ? true : false,
                }))
            );
    }, [data]);

    const dialogControl = (
        type: "info" | "success",
        message: string,
        index?: number
    ) => setDialogState({ type: type, message: message, index: index });

    function handleCheckboxChange(i: number, c: boolean): void {
        if (courseData) {
            const temp = [...courseData];
            temp[i].checked = c;
            setCourseData(temp);
        }
    }

    const handleSaveData = () => {
        setInfoAlert(true);
        dialogControl("info", data?.alert.alert, 0);
    };

    function saveEntries() {
        let response: { loading: boolean; error: boolean } = {
            loading: false,
            error: false,
        };
        (async () => {
            if (courseData) {
                //setProgress({ loading: true, error: false });
                const res: {
                    statusCode: number;
                    data: string|null;
                } = await saveRemedialClassData(courseData);
                if (res.statusCode === 200) {
                    console.log(res.data);

                    response = await fetchData();
                    console.log(infoAlert);
                    setInfoAlert(true);
                    dialogControl("success", res.data!, 0);
                } else {
                    if (res.statusCode === 401) {
                        router.push("/");
                    } else {
                    }
                }
                setProgress(response);
            }
        })();
    }
    return (
        <Stack gap={2}>
            <Dialog
                open={infoAlert}
                onClose={() => setInfoAlert(false)}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">
                    {dialogState?.type === "info" ? "Information" : "Success"}
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        {dialogState?.message}
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    {dialogState?.type === "info" ? (
                        <>
                            <Button
                                onClick={() => {
                                    if (
                                        courseData &&
                                        dialogState &&
                                        dialogState.index
                                    ) {
                                        const temp = [...courseData];
                                        temp[dialogState.index].checked = false;
                                        setCourseData(temp);
                                    }
                                    setInfoAlert(false);
                                }}
                            >
                                Disagree
                            </Button>
                            <Button
                                onClick={() => {
                                    (() => setInfoAlert(false))();
                                    saveEntries();
                                }}
                                autoFocus
                            >
                                Agree
                            </Button>
                        </>
                    ) : (
                        <Button onClick={() => setInfoAlert(false)} autoFocus>
                            Ok
                        </Button>
                    )}
                </DialogActions>
            </Dialog>
            <Card sx={{ p: 0 }} elevation={9} variant={"outlined"}>
                <CardHeader
                    title={
                        <Typography variant="h5" letterSpacing={1}>
                            Applicable Courses
                        </Typography>
                    }
                ></CardHeader>
                <Divider />
                <CardContent>
                    <TableContainer>
                        <Table
                            sx={{
                                whiteSpace: "nowrap",
                            }}
                        >
                            <TableHead>
                                <TableRow>
                                    <TableCell>
                                        <Typography variant="h6"> </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="h6">
                                            Course Code
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="h6">
                                            Course Title
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="h6">
                                            Status
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {courseData &&
                                    courseData.map((row, index) => (
                                        <TableRow key={index}>
                                            <TableCell>
                                                <Checkbox
                                                    disabled={row.editable}
                                                    checked={row.checked}
                                                    onChange={(e) =>
                                                        e.target.checked
                                                            ? handleCheckboxChange(
                                                                  index,
                                                                  true
                                                              )
                                                            : handleCheckboxChange(
                                                                  index,
                                                                  false
                                                              )
                                                    }
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body1">
                                                    {row.courseCode}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body1">
                                                    {row.courseName}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={
                                                        row.saved
                                                            ? "Saved"
                                                            : "Pending"
                                                    }
                                                    color={
                                                        row.saved
                                                            ? "primary"
                                                            : "success"
                                                    }
                                                    variant="outlined"
                                                />
                                            </TableCell>
                                        </TableRow>
                                    ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    <Box
                        sx={{
                            display: "flex",
                            placeContent: "center",
                            marginY: 2,
                        }}
                    >
                        <Button
                            variant="outlined"
                            sx={{ borderRadius: "8px" }}
                            onClick={handleSaveData}
                        >
                            Save
                        </Button>
                    </Box>
                </CardContent>
            </Card>
        </Stack>
    );
};

export default CourseList;
