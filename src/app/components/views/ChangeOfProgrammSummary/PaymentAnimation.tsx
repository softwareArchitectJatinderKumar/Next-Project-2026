
"use client";
import React from "react";
import { Box, Typography } from "@mui/material";

export default function PaymentStatusAnimation({
    status,
}: {
    status: "success" | "failure";
}) {
    const isSuccess = status === "success";
    const color = isSuccess ? "#4CAF50" : "#fd5a4eff";

    return (
        <Box
            textAlign="center"
            sx={{
                mt: 6,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
            }}
        >
        
            <Box
                sx={{
                    width: 110,
                    height: 110,
                    borderRadius: "50%",
                    backgroundColor: color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    animation: "scaleIn 0.6s ease-out forwards",
                    "@keyframes scaleIn": {
                        "0%": { transform: "scale(0)" },
                        "100%": { transform: "scale(1)" },
                    },
                }}
            >
                <Box
                    component="span"
                    sx={{
                        fontSize: "3rem",
                        color: "#fff",
                        opacity: 0,
                        transform: "scale(0)",
                        animation: "popIn 0.3s ease-out forwards",
                        animationDelay: "0.3s",
                        "@keyframes popIn": {
                            "0%": { opacity: 0, transform: "scale(0)" },
                            "100%": { opacity: 1, transform: "scale(1)" },
                        },
                    }}
                >
                    {isSuccess ? "✓" : "✕"}
                </Box>
            </Box>

            {/* Text */}
            <Typography
                variant="h5"
                fontWeight="bold"
                color={isSuccess ? "success.main" : "error.main"}
            >
                {isSuccess ? "Payment Successful!" : "Payment Failed!"}
            </Typography>

            <Typography variant="body2" color="text.secondary">
                {isSuccess
                    ? "Thank you! Your payment has been received."
                    : "Something went wrong. Please try again."}
            </Typography>
        </Box>
    );
}
