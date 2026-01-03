"use client"
import React, { useState } from "react";
import { CourseWorkCheckDataInterface, StudentUserInterface } from "@/app/api/interfaces/academic/phdCourseWork/interface";
import { Box, Card, Grid, IconButton, Slide, Snackbar, Typography } from "@mui/material";
import { TransitionProps } from "@mui/material/transitions";
import { submitDoc } from "@/app/actions/phdCourseWork/GetStudentDetails";
// import CloseIcon from "@mui/icons-material/Close";
import UploadFileForPhd from "./uploadFileForPhd";
import RequestStatus from "./RequestStatus";
import UserInfo from "./UserInfo";

type Props = {
    user: Partial<StudentUserInterface>;
    courseWorkCheckData: Partial<CourseWorkCheckDataInterface>;
}
export default function UploadDocumentForCourseWork({ user, courseWorkCheckData }: Props) {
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


    const handleImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile && selectedFile.size > 2 * 1024 * 1024) {
            setSnackbar({
                ...snackbar,
                open: true,
                message: "File size must be less than 2 MB",
            });
            e.target.value = "";
            setFile(null);
        } else if (selectedFile) {
            try {
                const res = await submitDoc(selectedFile) as unknown as { success: boolean; error?: string };

                if (res?.success) {
                    setFile(selectedFile);
                    setSnackbar({
                        ...snackbar,
                        open: true,
                        message: "File uploaded successfully!",
                    });
                } else {
                    setSnackbar({
                        ...snackbar,
                        open: true,
                        message: `Upload failed: ${res.error}`,
                    });
                    e.target.value = "";
                    setFile(null);
                }
            } catch (err) {
                setSnackbar({
                    ...snackbar,
                    open: true,
                    message: "Unexpected error occurred while uploading",
                });
                e.target.value = "";
                setFile(null);
            }
        }
    }

    return (
        <>
            <Card elevation={9} variant="outlined" sx={{ px: 5 }} >
                < RequestStatus  CourseWorkStatus= "False"/>
                <Box px={5} textAlign="center" color="success.main" borderRadius="8px" p={2} bgcolor="#f9f9f9">
                    <Typography variant="h5" color="error.main">
                        Your request for "{courseWorkCheckData?.courseWorkOption}" has been rejected.
                    </Typography>
                    <Typography variant="h6" color="error.main">
                        Please submit the required documents to proceed with your course work option change.
                    </Typography>
                </Box>
            </Card>
            <Card>
                <UserInfo user={user} ta="center" brd="8px" />
                <Box mt={2} px={5} textAlign="center" borderRadius="8px">
                    {/* <input
                            id="fileInput"
                            type="file"
                            accept="image/*,.pdf"
                            className="hidden"
                            onChange={handleImage}
                        /> */}
                        <UploadFileForPhd />
                </Box>
            </Card>
            {/* <Snackbar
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
            /> */}
        </>

    )
}