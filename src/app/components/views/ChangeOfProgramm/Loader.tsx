'use client'; // 🔑 important to avoid SSR/hydration issues
import React from "react";
import Box from "@mui/material/Box";
import { keyframes } from "@mui/system";

import { CircularProgress, Typography, useTheme } from "@mui/material";


export const AppLoader: React.FC<{
    height?: string;
    dotSize?: number;
    color?: string;
    speed?: number;
}> = ({
    // height = "70vh",
    dotSize = 14,
    color,
    speed = 1.4,
}) => {
        const theme = useTheme();

        return (
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 1,
                    height:"70vh"
                }}
            >
                {[0, 1, 2].map((i) => (
                    <Box
                        key={i}
                        sx={{
                            width: dotSize,
                            height: dotSize,
                            borderRadius: "50%",
                            bgcolor: color || theme.palette.primary.main,
                            animation: `pulse ${speed}s ease-in-out infinite`,
                            animationDelay: `${i * 0.2}s`,
                            "@keyframes pulse": {
                                "0%, 80%, 100%": { transform: "scale(0)" },
                                "40%": { transform: "scale(1)" },
                            },
                        }}
                    />
                ))}
            </Box>
        );
    };




export default AppLoader