import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography } from "@mui/material";

type StatusProps = {
    isInterfaceOpen: {
        isOpen: boolean;
        timesInMinutes: number;
        isElegible: boolean;
        isIntrested: boolean;
        isPlacementRegistered: boolean;
    } | null;

    CloseInterface: (isOpen: boolean) => void;
};

type InitialData = {
    isOpen: boolean;
    remainingTimeInSeconds: number;
};

const OpenCloseStatus: React.FC<StatusProps> = ({
    isInterfaceOpen,
    CloseInterface,
}) => {
    const [initData, setInitData] = useState<InitialData | null>(null);

    useEffect(() => {
        if (isInterfaceOpen) {
            setInitData({
                isOpen: isInterfaceOpen.isOpen,
                remainingTimeInSeconds: isInterfaceOpen.timesInMinutes * 60,
            });
        }
    }, [isInterfaceOpen]);

    useEffect(() => {
        if (
            !initData ||
            !initData.isOpen ||
            initData.remainingTimeInSeconds <= 0
        )
            return;

        let timeoutId: NodeJS.Timeout | null = null;

        const intervalId = setInterval(() => {
            setInitData((prevData) => {
                if (!prevData) return prevData;

                const newTime = Math.max(
                    prevData.remainingTimeInSeconds - 1,
                    0
                );

                if (newTime === 0) {
                    timeoutId = setTimeout(() => {
                        CloseInterface(false);
                    }, 0);
                    clearInterval(intervalId);
                }

                return {
                    ...prevData,
                    remainingTimeInSeconds: newTime,
                };
            });
        }, 1000);

        return () => {
            clearInterval(intervalId);
            if (timeoutId) clearTimeout(timeoutId);
        };
    }, [initData]);

    function formatRemainingTime(seconds: number): string {
        const days = Math.floor(seconds / (24 * 3600));
        const hours = Math.floor((seconds % (24 * 3600)) / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = Math.floor(seconds % 60);

        return `${days}d ${String(hours).padStart(2, "0")}:${String(
            minutes
        ).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }

    return (
        <Card sx={{ padding: 0 }} elevation={9} variant={"outlined"}>
            <CardContent>
                <Typography textAlign={"center"} variant="h3">
                    {initData &&
                        (initData.remainingTimeInSeconds > 0 && initData.isOpen
                            ? "Interface will get closed in " +
                              formatRemainingTime(
                                  initData.remainingTimeInSeconds
                              )
                            : "Interface is Closed")}
                </Typography>
            </CardContent>
        </Card>
    );
};

export default OpenCloseStatus;
