"use client";

import {
    Alert,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    IconButton,
    Stack,
} from "@mui/material";
import Notes from "./Notes";
import CourseList from "./CourseList";
import NotElegible from "./NotEligible";
import { useEffect, useState } from "react";
import { getAuthAndCourseData } from "@/app/actions/RemedialClassRequestAction/getAuthAndCourseData";
import { useRouter } from "next/navigation";
import RemedialClassSkeleton from "./RemedialClassSkeleton";
import ErrorPage from "./ErrorPage";

import Collapse from "@mui/material/Collapse";
import CloseIcon from "@mui/icons-material/Close";
import React from "react";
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
const RemedialClassesRequest = ({
    setTitle,
}: {
    setTitle: (title: string) => void;
}) => {
    const [isEligible, setIsEligible] = useState<boolean>();
    const [progress, setProgress] = useState({ loading: false, error: false });
    const [data, setData] = useState<DataType>();

    const fetchData = async () => {
        const res: {
            statusCode: number;
            data: DataType | null;
        } = await getAuthAndCourseData();

        if (res.statusCode === 200) {
            setIsEligible(res.data?.alert.isAllowed);
            setData(res.data!);
            setTitle(res.data!.alert.heading.toString());
            return { loading: false, error: false };
        } else {
            if (res.statusCode === 401) {
                router.push("/");
                return { loading: false, error: false };
            } else {
                return { loading: false, error: true };
            }
        }
    };
    const router = useRouter();
    useEffect(() => {
        setProgress({ loading: true, error: false });
        (async () => {
            const response = await fetchData();
            setProgress(response);
        })();
    }, []);

    return (
        <Stack gap={2}>
            {progress.loading ? (
                <RemedialClassSkeleton />
            ) : progress.error ? (
                <ErrorPage />
            ) : isEligible ? (
                data && (
                    <Stack gap={2}>
                        <Notes instruction={data.alert.instruction} />
                        <CourseList
                            data={data}
                            setProgress={setProgress}
                            fetchData={fetchData}
                        />
                    </Stack>
                )
            ) : (
                <NotElegible
                    title={data ? data.alert.heading : "this interface"}
                />
            )}
        </Stack>
    );
};

export default RemedialClassesRequest;
